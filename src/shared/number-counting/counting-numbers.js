  /* counting-numbers.js
     The number cards (home "Measures" and the partnership page): the card rises and its numbers count up together.
     Scrolling back up into it from below finds it finished; it plays again only after it has dropped off the bottom. */
  if (!calm) $$('.measured, .count').forEach((card) => {
    const nums = [...card.querySelectorAll('[data-count]')], row = card.querySelector('.tallies') || card; let run = 0, done = false;
    const show = (p) => { nums.forEach((n) => { n.textContent = Math.floor(n.dataset.count * p); }); card.style.setProperty('--p', p.toFixed(3)); };
    let below = false;  // true once the card has been under the screen, so the next sight of it is from above
    const finished = () => { cancelAnimationFrame(run); done = true; below = false; card.classList.add('quiet', 'on'); show(1); };
    show(0);
    new IntersectionObserver(([e]) => {
      if (e.intersectionRatio < .08 || card.classList.contains('on')) return;
      if (!below && e.boundingClientRect.top < 0) return finished();  // first sight is while scrolling back up
      card.classList.add('on');
    }, { threshold: [0, .08] }).observe(card);
    new IntersectionObserver(([e]) => {
      // as soon as the first numbers show, so nobody waits looking at zeros
      if (done || !e.isIntersecting || e.intersectionRatio < .1) return;
      done = true;
      let first = 0; const tick = (now) => { first = first || now; const p = Math.min((now - first) / 400, 1); show(p); if (p < 1) run = requestAnimationFrame(tick); };
      run = requestAnimationFrame(tick);
    }, { threshold: [0, .1] }).observe(row);
    // the view is stretched far upwards, so "not seen" can only mean the card is below the screen, however the visitor got there
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (e.boundingClientRect.bottom <= 0) finished(); return; }  // jumped straight past it
      cancelAnimationFrame(run); done = false; below = true; card.classList.remove('on', 'quiet'); show(0);
    }, { rootMargin: '100000px 0px 0px 0px' }).observe(card);
  });
