  /* work.js
     Work: the green line moves to the chosen name, and choosing a name brings its card up over the heading. */
  const picks = $('.picks');
  if (picks) {
    const line = () => {
      const l = picks.querySelector('input:checked + label');
      picks.style.setProperty('--x', l.offsetLeft + 'px');
      picks.style.setProperty('--w', l.offsetWidth + 'px');
    };
    new ResizeObserver(line).observe(picks);
    document.fonts.ready.then(line);
    picks.addEventListener('change', () => {
      line();
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollTo({ top: picks.getBoundingClientRect().top + scrollY - 90, behavior: calm ? 'auto' : 'smooth' });
    });
  }
