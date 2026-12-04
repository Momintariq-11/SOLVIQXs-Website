  /* work.js
     Work: the green line moves to the chosen name, without scrolling the page. */
  const picks = $('.picks');
  if (picks) {
    const line = () => {
      const l = picks.querySelector('input:checked + label');
      picks.style.setProperty('--x', l.offsetLeft + 'px');
      picks.style.setProperty('--w', l.offsetWidth + 'px');
    };
    new ResizeObserver(line).observe(picks);
    document.fonts.ready.then(line);
    picks.addEventListener('change', line);
  }

  // the heading fades away as the card rises over it, so it is never left cut in half
  const head = $('.work > .head');
  if (head) {
    let waiting = false;
    const fade = () => {
      waiting = false;
      const card = $$('.work .wk').find((c) => c.offsetHeight);
      if (!card) return;
      // 0 while the card is below the names, 1 once it has covered the lower part of the heading block
      const stuck = getComputedStyle(head).position === 'sticky';
      const covered = stuck ? (head.getBoundingClientRect().bottom - card.getBoundingClientRect().top) / (head.offsetHeight * .45) : 0;
      head.style.opacity = 1 - Math.min(1, Math.max(0, covered));
      head.style.visibility = covered >= 1 ? 'hidden' : '';
    };
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(fade); } }, { passive: true });
    addEventListener('resize', fade);
    fade();
  }
