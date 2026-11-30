    /* approach.js
       The four steps arrive as they are scrolled to, and leave again. */
    const steps = $('#steps'), lis = $$('li', steps);
    onScroll.push((h) => {
      const s = steps.getBoundingClientRect(), sp = clamp((h * .96 - s.top) / Math.max(s.height * .85, h * .35));
      // each step also leaves again once it has moved up towards the top
      // in one column (phones) each step enters as its own top comes up the screen, so the movement is seen
      const column = lis[1].offsetTop > lis[0].offsetTop;
      lis.forEach((li, i) => { const r = li.getBoundingClientRect(); li.classList.toggle('on', (column ? r.top < h * .8 : sp > i / 4 + .06) && r.bottom > h * .28); });
    });
