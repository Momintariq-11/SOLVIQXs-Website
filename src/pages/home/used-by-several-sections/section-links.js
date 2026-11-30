  /* section-links.js
     Addresses with #section: old names are forwarded, and the page lands once everything has its size. */
    const OLD = { '#faq': '#faqs', '#process': '#workflow', '#software': '#services' };
    const forward = () => { const to = OLD[location.hash]; if (to) { history.replaceState(null, '', to); document.querySelector(to).scrollIntoView(); } };
    addEventListener('hashchange', forward); forward();
    // arriving from another page with #section in the address: land on it once everything has its size,
    // unless the visitor has already started moving (slow lettering used to pull them back)
    let moved = false;
    ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach((n) => addEventListener(n, () => { moved = true; }, { passive: true, once: true }));
    if (location.hash) document.fonts.ready.then(() => requestAnimationFrame(() => {
      if (moved) return;
      const card = location.hash.match(/^#service-([0-6])$/);
      if (card) goCraft(+card[1], 'instant'); else document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }));
