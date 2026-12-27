
"use strict";

const local=["127.0.0.1","localhost"]
  .includes(location.hostname);

const launch=document.getElementById("launch");

if(launch && local){

  try{

    const url=new URL(launch.dataset.destination);

    if(
      url.protocol==="https:" &&
      !url.username &&
      !url.password &&
      !url.port &&
      !url.search &&
      !url.hash &&
      url.hostname.endsWith(".papaninteraktif.com")
    ){

      launch.href=url.href;
      launch.target="_blank";
      launch.rel="noopener noreferrer";
      launch.removeAttribute("aria-disabled");
    }

  }catch{}
}

const share=document.getElementById("share");
const panel=document.getElementById("share-panel");
const copy=document.getElementById("copy");
const input=document.getElementById("canonical-url");
const status=document.getElementById("share-status");

if(share && panel && local){

  share.addEventListener("click",()=>{

    panel.hidden=!panel.hidden;
    share.setAttribute(
      "aria-expanded",String(!panel.hidden)
    );
  });

}else if(share){

  share.disabled=true;
}

if(copy && input && local){

  copy.addEventListener("click",async()=>{

    try{

      await navigator.clipboard.writeText(input.value);

      status.textContent=
        document.documentElement.lang==="id"
          ?"Tautan disalin":"Link copied";

    }catch{

      input.focus();
      input.select();

      status.textContent=
        document.documentElement.lang==="id"
          ?"Salin tautan secara manual."
          :"Copy the link manually.";
    }
  });
}
