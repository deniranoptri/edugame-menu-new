
const ENDPOINT = "https://script.google.com/macros/s/AKfycbwhu2LqmjuF9lTXZjigxxCwiBxAWEzUnKhoV04I_yD4eupl25Uv7mKns5OgG8musvmD/exec";
const root = document.getElementById('teacherCommunity');

if(root) {
  const words = {
    id: {
      title:'Ruang Sapa Guru',
      slogan:'Suara Guru, Inspirasi MANDAI.',
      intro:'Setiap ide dan masukan Bapak/Ibu Guru membantu kami menghadirkan pembelajaran yang lebih bermakna.',
      compose:'Sampaikan Inspirasi',
      name:'Nama Bapak/Ibu Guru',
      message:'Pesan atau usulan',
      send:'Kirim Inspirasi',
      feed:'Suara Sahabat Guru',
      loading:'Memuat pesan guru...',
      empty:'Belum ada pesan.',
      error:'Pesan belum dapat dimuat.',
      sending:'Mengirim...',
      success:'Terima kasih! Pesan berhasil terverifikasi.',
      pending:'Pesan belum terkonfirmasi. Periksa daftar sebelum mengirim ulang.',
      more:'Lihat lebih banyak',
      privacy:'Pesan dan nama akan tampil untuk publik. Jangan sertakan data pribadi siswa.'
    },
    en: {
      title:'Teacher Community',
      slogan:'Teacher Voices, MANDAI Inspiration.',
      intro:'Your ideas and feedback help us create more meaningful learning experiences.',
      compose:'Share Your Inspiration',
      name:'Your name',
      message:'Message or suggestion',
      send:'Send Inspiration',
      feed:'Teacher Voices',
      loading:'Loading teacher messages...',
      empty:'No messages yet.',
      error:'Unable to load messages.',
      sending:'Sending...',
      success:'Thank you! Your message has been verified.',
      pending:'Message not confirmed. Check the list before sending again.',
      more:'Show more',
      privacy:'Names and messages are public. Do not include personal student information.'
    }
  };

  const tr = ()=>words[
    document.documentElement.lang.startsWith('en')?'en':'id'
  ];

  const make = (tag,cls,value)=>{
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(value!==undefined) node.textContent=value;
    return node;
  };

  const labels=[];
  function label(tag,cls,key){
    const node=make(tag,cls,tr()[key]);
    labels.push([node,key]);
    return node;
  }

  const hero=make('header','tc-hero');
  hero.append(
    make('span','tc-eyebrow','MANDAI TEACHER COMMUNITY'),
    label('h2','','title'),
    label('strong','','slogan'),
    label('p','','intro')
  );

  const grid=make('div','tc-grid');
  const form=make('form','tc-form');
  const name=make('input','tc-input');
  name.id='tcName';
  name.required=true;
  name.maxLength=100;
  name.autocomplete='name';

  const message=make('textarea','tc-input');
  message.id='tcMessage';
  message.required=true;
  message.maxLength=1500;
  message.rows=4;

  const nameLabel=label('label','','name');
  nameLabel.htmlFor=name.id;

  const messageLabel=label('label','','message');
  messageLabel.htmlFor=message.id;

  const submit=label('button','tc-submit','send');
  submit.type='submit';

  const feedback=make('p','tc-feedback');
  feedback.setAttribute('role','status');

  form.append(
    label('h3','','compose'),
    nameLabel,name,messageLabel,message,
    label('small','tc-privacy','privacy'),
    submit,feedback
  );

  const feed=make('section','tc-feed');
  const list=make('div','tc-list');
  const more=label('button','tc-more','more');
  more.type='button';
  more.hidden=true;

  feed.append(label('h3','','feed'),list,more);
  grid.append(form,feed);
  root.append(hero,grid);

  let comments=[];
  let loaded=false;
  let failed=false;
  let busy=false;
  let fetching=false;
  let limit=5;
  let feedbackKey='';

  function render(){
    list.replaceChildren();

    if(!comments.length){
      list.append(make('p','tc-empty',
        tr()[failed?'error':loaded?'empty':'loading']
      ));
    }

    for(const c of comments.slice(0,limit)){
      const card=make('article','tc-comment');
      const heading=make('div','tc-comment-head');
      const avatar=make('span','tc-avatar',
        String(c.nama||'?').trim().slice(0,1).toUpperCase()
      );

      const identity=make('div','tc-identity');
      identity.append(
        make('strong','',String(c.nama||'')),
        make('small','',String(c.waktu||''))
      );

      heading.append(avatar,identity);
      card.append(
        heading,
        make('p','',String(c.komentar||''))
      );
      list.append(card);
    }

    more.hidden=comments.length<=limit;
  }

  async function read(){
    const res=await fetch(ENDPOINT+'?t='+Date.now(),{
      cache:'no-store',
      signal:AbortSignal.timeout(15000)
    });

    if(!res.ok) throw Error('HTTP '+res.status);

    const data=await res.json();

    if(data.status!=='success'||!Array.isArray(data.comments))
      throw Error('Invalid response');

    return data.comments.filter(c=>c&&
      typeof c.nama==='string'&&
      typeof c.komentar==='string'
    );
  }

  async function refresh(){
    if(fetching||busy) return;
    fetching=true;

    try{
      comments=await read();
      loaded=true;
      failed=false;
    }catch{
      failed=true;
    }finally{
      fetching=false;
      render();
    }
  }

  more.addEventListener('click',()=>{
    limit+=5;
    render();
  });

  form.addEventListener('submit',async e=>{
    e.preventDefault();

    const nama=name.value.trim();
    const komentar=message.value.trim();

    if(busy||fetching||!nama||!komentar) return;

    busy=true;
    submit.disabled=true;
    name.readOnly=true;
    message.readOnly=true;
    submit.textContent=tr().sending;
    feedback.textContent='';

    const count = rows=>rows.filter(c=>
      c.nama.trim()===nama &&
      c.komentar.trim()===komentar
    ).length;

    try{
      // Baseline GET prevents an old identical comment
      // from being mistaken for a new submission.
      comments=await read();
      const before=count(comments);

      await fetch(ENDPOINT,{
        method:'POST',
        mode:'no-cors',
        headers:{'Content-Type':'text/plain;charset=UTF-8'},
        body:JSON.stringify({nama,komentar}),
        signal:AbortSignal.timeout(15000)
      });

      let confirmed=false;

      for(const delay of [1200,2000,2500]){
        await new Promise(r=>setTimeout(r,delay));

        try{
          comments=await read();
          loaded=true;
          failed=false;
          render();

          if(count(comments)>before){
            confirmed=true;
            break;
          }
        }catch{}
      }

      feedbackKey=confirmed?'success':'pending';

      if(confirmed) form.reset();

    }catch{
      feedbackKey='pending';
    }finally{
      busy=false;
      submit.disabled=false;
      name.readOnly=false;
      message.readOnly=false;
      submit.textContent=tr().send;
      feedback.textContent=tr()[feedbackKey];
    }
  });

  new MutationObserver(()=>{
    for(const [node,key] of labels)
      node.textContent=tr()[key];

    if(busy) submit.textContent=tr().sending;
    if(feedbackKey) feedback.textContent=tr()[feedbackKey];
    render();
  }).observe(document.documentElement,{
    attributes:true,
    attributeFilter:['lang']
  });

  render();

  // GR11B: fetch near viewport; poll only while visible.
  let pollTimer;
  let nearFeed=false;
  let visibleFeed=false;
  function schedulePoll(){
    clearTimeout(pollTimer);
    if(document.hidden || !visibleFeed) return;
    pollTimer=setTimeout(async()=>{
      if(!document.hidden && visibleFeed) await refresh();
      schedulePoll();
    },30000);
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      nearFeed=entries[0].isIntersecting;
      if(nearFeed && !document.hidden && !loaded) refresh();
    },{rootMargin:'300px'}).observe(root);
    new IntersectionObserver(entries=>{
      visibleFeed=entries[0].isIntersecting;
      if(visibleFeed && !document.hidden) refresh();
      schedulePoll();
    }).observe(root);
  }else{
    nearFeed=visibleFeed=true;
    refresh();
  }
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && (visibleFeed || (nearFeed && !loaded))) refresh();
    schedulePoll();
  });
}
