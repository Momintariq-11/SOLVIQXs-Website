  /* footer-name.js
     The large name at the bottom of every page rises as it comes into view. */
  // the large name at the bottom comes up as soon as it starts to show, quicker when the scrolling is quick;
  // it waits below again once it is off the screen
  const giantName = $('.giant'); let wasY = scrollY, wasAt = 0;
  onScroll.push((h) => {
    const now = performance.now(), speed = Math.abs(scrollY - wasY) / Math.max(16, now - wasAt); wasY = scrollY; wasAt = now; // pixels per millisecond
    const r = giantName.getBoundingClientRect();
    if (r.top > h) giantName.classList.remove('up');
    else if (r.top < h - r.height * .1 && !giantName.classList.contains('up')) {
      giantName.style.setProperty('--t', Math.max(.45, .85 - speed * .13).toFixed(2) + 's'); giantName.classList.add('up');
    }
  });
