// R10 UX0203 - Independent enhancement
(() => {
  const en = document.documentElement.lang === 'en';
  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const behavior = () =>
    reduced.matches ? 'instant' : 'smooth';

  // Back to top
  const topButton = document.createElement('button');

  topButton.type = 'button';
  topButton.id = 'mandaiBackToTop';
  topButton.className = 'mandai-back-to-top';
  topButton.hidden = true;

  topButton.setAttribute(
    'aria-label',
    en ? 'Back to top' : 'Kembali ke atas'
  );

  topButton.title =
    en ? 'Back to top' : 'Kembali ke atas';

  const arrow = document.createElement('span');
  arrow.textContent = '\u2191';
  arrow.setAttribute('aria-hidden','true');

  topButton.appendChild(arrow);
  document.body.appendChild(topButton);

  topButton.addEventListener('click', () => {
    const main = document.getElementById('mainContent');

    if (main) main.focus({preventScroll:true});

    window.scrollTo({
      top: 0,
      behavior: behavior()
    });
  });

  // Observe existing navigation without changing its handlers.
  const nav = document.getElementById('primaryNav');

  const entries = nav
    ? Array.from(nav.querySelectorAll('a[href]'))
        .map(link => {
          try {
            const url = new URL(
              link.getAttribute('href'),
              location.href
            );

            if (
              url.origin !== location.origin ||
              url.pathname !== location.pathname ||
              !url.hash
            ) return null;

            const target = document.getElementById(
              decodeURIComponent(url.hash.slice(1))
            );

            return target ? {link,target} : null;
          } catch {
            return null;
          }
        })
        .filter(Boolean)
    : [];

  let queued = false;

  function updateUX() {
    queued = false;

    const modalOpen = Boolean(
      document.querySelector('dialog[open]')
    );

    topButton.hidden =
      window.scrollY < 900 || modalOpen;

    if (!entries.length) return;

    const header = document.querySelector('.site-header');

    const offset = header
      ? Math.max(
          0,
          header.getBoundingClientRect().bottom
        ) + 40
      : 100;

    let current = null;

    for (const entry of entries) {
      const rect = entry.target.getBoundingClientRect();

      if (rect.height <= 0) continue;

      if (
        rect.top <= offset &&
        rect.bottom > offset
      ) {
        current = entry.target;
      }
    }

    for (const entry of entries) {
      const active = entry.target === current;

      entry.link.classList.toggle(
        'mandai-ux-nav-active',
        active
      );
    }
  }

  function scheduleUpdate() {
    if (queued) return;

    queued = true;
    requestAnimationFrame(updateUX);
  }

  window.addEventListener(
    'scroll',
    scheduleUpdate,
    {passive:true}
  );

  window.addEventListener(
    'resize',
    scheduleUpdate,
    {passive:true}
  );

  window.addEventListener(
    'hashchange',
    scheduleUpdate
  );

  // Keep the floating control out of open dialogs.
  const dialogs = document.querySelectorAll('dialog');

  const observer = new MutationObserver(scheduleUpdate);

  for (const dialog of dialogs) {
    observer.observe(dialog,{
      attributes:true,
      attributeFilter:['open']
    });
  }

  scheduleUpdate();
})();

/* MC11B: no automatic native prompt, no network calls, no service worker. */
(() => {
  'use strict';
  const notice = document.getElementById('mandaiInstallNotice');
  const footer = document.getElementById('mandaiInstallFooter');
  if (!notice || !footer) return;
  const by = id => document.getElementById(id);
  const tagline = by('heroTagline');
  const mainButton = by('mandaiInstallNow'), later = by('mandaiInstallLater');
  const footerButton = by('mandaiInstallFooterButton');
  const help = by('mandaiInstallHelp'), footerHelp = by('mandaiInstallFooterHelp');
  const key = 'mandai-install-snooze-v1', week = 604800000;
  const mode = matchMedia('(display-mode: standalone)');
  const ios = /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (/Mac/i.test(navigator.platform || '') && navigator.maxTouchPoints > 1);
  const chromium = /Chrome\/|Chromium\/|Edg\/|CriOS\/|EdgiOS\/|SamsungBrowser\//i.test(navigator.userAgent);
  const safariMac = /Macintosh/i.test(navigator.userAgent) && /Version\/(?:1[7-9]|[2-9]\d)\./.test(navigator.userAgent) && /Safari\//.test(navigator.userAgent);
  const guideSupported = ios || chromium || safariMac || (/Android/i.test(navigator.userAgent) && /Firefox\//i.test(navigator.userAgent));
  let deferred = null, busy = false, installed = false, snoozed = 0, timer = null;
  try { const v = Number(localStorage.getItem(key)); if (Number.isFinite(v)) snoozed = Math.min(Math.max(v, 0), Date.now() + week); } catch {}
  const standalone = () => installed || mode.matches || navigator.standalone === true;
  const eligible = () => !standalone() && (deferred !== null || guideSupported);
  const text = {
    id: ['Instal aplikasi MANDAI','Akses media belajar dari layar utama perangkat, tanpa mengetik alamat website lagi.','Instal MANDAI','Cara instal MANDAI','Nanti saja','Buka menu Bagikan, pilih Tambah ke Layar Utama jika tersedia. Jika tidak, buka MANDAI di Safari.','Buka menu browser, cari Instal aplikasi atau Tambahkan ke layar utama jika tersedia. Pada Safari Mac, gunakan File → Tambah ke Dock.'],
    en: ['Install MANDAI','Open your learning media from your home screen without typing the website address again.','Install MANDAI','How to install MANDAI','Not now','Open Share, then choose Add to Home Screen if available. Otherwise, open MANDAI in Safari.','Open your browser menu and look for Install app or Add to Home Screen if available. On Safari for Mac, use File → Add to Dock.']
  };
  const words = () => text[document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'id'];
  function showNotice(show) {
    notice.hidden = !show;
    if (tagline) tagline.hidden = show;
  }
  function sync() {
    const w = words();
    by('mandaiInstallTitle').textContent = w[0];
    by('mandaiInstallDescription').textContent = w[1];
    mainButton.textContent = footerButton.textContent = deferred ? w[2] : w[3];
    later.textContent = w[4];
    help.textContent = footerHelp.textContent = ios ? w[5] : w[6];
    footer.hidden = !eligible();
    if (!eligible()) showNotice(false);
    mainButton.disabled = footerButton.disabled = busy;
  }
  function hideHelp() {
    help.hidden = footerHelp.hidden = true;
    mainButton.setAttribute('aria-expanded','false');
    footerButton.setAttribute('aria-expanded','false');
  }
  function snooze() {
    snoozed = Date.now() + week;
    try { localStorage.setItem(key, String(snoozed)); } catch {}
    showNotice(false);
    hideHelp();
  }
  function reveal() {
    if (!eligible() || document.hidden || Date.now() < snoozed || !notice.hidden) return;
    const hero = by('top');
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= innerHeight) return;
    showNotice(true);
  }
  function schedule() {
    if (timer !== null || !eligible() || document.hidden || Date.now() < snoozed || !notice.hidden) return;
    timer = setTimeout(() => { timer = null; reveal(); }, 1800);
  }
  function offer(e) {
    if (!e.isTrusted || (e.type === 'keydown' && ['Tab','Shift','Control','Alt','Meta','Escape'].includes(e.key))) return;
    reveal();
  }
  async function install(btn, instructions) {
    if (!eligible() || busy) return;
    if (!deferred) {
      instructions.hidden = !instructions.hidden;
      btn.setAttribute('aria-expanded',String(!instructions.hidden));
      return;
    }
    const prompt = deferred;
    deferred = null;
    busy = true;
    sync();
    try {
      const result = await prompt.prompt();
      const choice = result?.outcome ? result : await prompt.userChoice;
      if (choice?.outcome === 'accepted') { installed = true; snooze(); }
      else snooze();
    } catch {
      // Native prompt unavailable: provide browser-menu instructions, never force a retry.
      instructions.hidden = false;
      btn.setAttribute('aria-expanded','true');
    } finally {
      busy = false;
      sync();
    }
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    if (standalone()) return;
    deferred = e;
    hideHelp();
    sync();
    schedule();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    deferred = null;
    snooze();
    sync();
  });
  if (mode.addEventListener) mode.addEventListener('change', () => { if (mode.matches) showNotice(false); sync(); schedule(); });
  document.addEventListener('pointerup', offer, {passive:true});
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('keydown', offer);
  mainButton.addEventListener('click', () => install(mainButton, help));
  footerButton.addEventListener('click', () => install(footerButton, footerHelp));
  later.addEventListener('click', snooze);
  new MutationObserver(sync).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
  sync();
  schedule();
})();
