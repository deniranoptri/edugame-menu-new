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