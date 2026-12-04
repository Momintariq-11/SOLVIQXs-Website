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
