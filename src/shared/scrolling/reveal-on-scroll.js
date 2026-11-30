  /* reveal-on-scroll.js
     Elements with class "rise" come in as they reach the screen and leave again at the top or bottom. */
  // pieces come in as they reach the screen and leave again at the top or bottom, every time, in both directions
  const reveal = (els, target) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const above = e.boundingClientRect.top < (e.rootBounds ? e.rootBounds.top : 0), el = target(e.target);
      // leaving by the top starts while half of it can still be seen; arriving from below starts at once
      const on = e.isIntersecting && e.intersectionRatio >= (above ? .55 : .1);
      el.classList.toggle('in', on); el.classList.toggle('above', above && !on);
    }), { threshold: [0, .1, .55], rootMargin: '-9% 0px 0px 0px' });
    els.forEach((el) => io.observe(el));
  };
  reveal($$('.rise'), (el) => el);
  reveal($$('#statement'), (el) => el.closest('.what'));
