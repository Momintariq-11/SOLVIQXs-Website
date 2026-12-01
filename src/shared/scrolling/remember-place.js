  /* remember-place.js
     After a reload or Back, the page returns to where the visitor was. Browsers try this themselves, but before the page has its
     final height, so the place can be lost or shifted. */
  try {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const KEY = 'place:' + location.pathname, kind = performance.getEntriesByType('navigation')[0]?.type;
    let wanted = (kind === 'reload' || kind === 'back_forward') && !location.hash ? +sessionStorage.getItem(KEY) || 0 : 0, timer = 0;
    const keep = () => { try { sessionStorage.setItem(KEY, Math.round(scrollY)); } catch (err) { /* private browsing: nothing is kept */ } };
    // nothing is saved until the old place has been restored, or the visitor has moved on their own
    addEventListener('scroll', () => { if (wanted) return; clearTimeout(timer); timer = setTimeout(keep, 120); }, { passive: true });
    addEventListener('pagehide', () => { if (!wanted) keep(); });
    ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach((name) => addEventListener(name, () => { wanted = 0; }, { passive: true, once: true }));
    const restore = (y) => { if (wanted) scrollTo({ top: y, behavior: 'instant' }); };
    if (wanted) {
      const y = wanted;
      // once the lettering has its size, and again a moment later for anything that still changes the height
      document.fonts.ready.then(() => requestAnimationFrame(() => { restore(y); setTimeout(() => { restore(y); wanted = 0; }, 600); }));
    }
  } catch (err) { /* storage blocked: the browser's own behaviour applies */ }
