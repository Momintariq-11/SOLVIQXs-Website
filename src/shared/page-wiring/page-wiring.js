  /* page-wiring.js
     Runs on every page, last: sizing, scrolling, the top bar, the phone menu, the year and tidy addresses. */
  // sizes things to the screen
  const layout = () => {
    onLayout.forEach((f) => f());
  };
  let lastY = scrollY;
  const foot = $('footer');
  // top bar: appears as glass once scrolled, white over dark parts, marks the current page
  const scroll = () => {
    const h = innerHeight;
    header.classList.toggle('up', scrollY > (touch ? 6 : 40)); // on phones the bar frosts at once, before words pass under the name
    const speed = Math.min(Math.abs(scrollY - lastY) / 70, 1);
    if (speed > .2) { header.classList.remove('open'); $('.burger').setAttribute('aria-expanded', 'false'); }
    lastY = scrollY;
    document.documentElement.classList.toggle('end', foot.getBoundingClientRect().top < h * .5);
    onScroll.forEach((f) => f(h));
    let on = ''; ['about', 'workflow', 'services', 'work', 'measure', 'founder', 'faqs', 'contact'].forEach((id) => { if (document.getElementById(id)?.getBoundingClientRect().top < h * .45) on = id; });
    links.forEach((a) => a.classList.toggle('on', a.hash === '#' + on));
    if (chosen) release(200); else if (!navBox.matches(':hover')) menu.rest();
  };
  // at most once per screen refresh, however many scroll events arrive
  let waiting = false;
  addEventListener('scroll', () => { if (waiting) return; waiting = true; requestAnimationFrame(() => { waiting = false; scroll(); }); }, { passive: true });
  let sized = innerWidth + 'x' + viewH();
  addEventListener('resize', () => {
    // measuring everything again each time a browser bar moved made phones lag
    const size = innerWidth + 'x' + viewH();
    if (size !== sized) { sized = size; fitMega(); layout(); menu.again(); }
    scroll();
  });
  document.fonts.ready.then(() => { fitMega(); layout(); scroll(); menu.again(); });
  // a tapped link to a section: if lettering arrives while the page is still on its way, it changes heights, so aim again
  let aim = null, forget;
  addEventListener('touchstart', () => { aim = null; }, { passive: true });
  addEventListener('wheel', () => { aim = null; }, { passive: true });
  addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a || a.hash.length < 2) return; aim = $(a.hash); clearTimeout(forget); forget = setTimeout(() => { aim = null; }, 2000); });
  document.fonts.addEventListener('loadingdone', () => { fitMega(); layout(); scroll(); menu.again(); aim?.scrollIntoView(); });
  layout(); scroll();

  // phone menu button
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', header.classList.toggle('open')));
  links.forEach((a) => a.addEventListener('click', () => { header.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
  // copyright year
  $('#year').textContent = new Date().getFullYear();
  // keep the address clean: scroll to the section, then drop the #name
  const clean = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); };
  addEventListener('hashchange', clean);
  document.fonts.ready.then(() => requestAnimationFrame(clean));
