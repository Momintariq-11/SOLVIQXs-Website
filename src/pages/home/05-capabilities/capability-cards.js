  /* capability-cards.js
     Capability cards: sized to the screen, stacked while scrolling, leaning toward the mouse. */
        const tiles = $$('.svc');
    // capability cards: sized to the screen and stacked on each other while scrolling
    const stackCards = () => {
      const H = viewH();
      tiles.forEach((t) => { t.style.marginTop = t.style.marginBottom = ''; });
      const side = H <= 500 && innerWidth > H, narrow = innerWidth <= 900 && !side, first = narrow || side ? 78 : 100, step = side ? 6 : narrow ? (H > 760 && innerWidth > 480 ? 15 : 11) : H < 720 ? 13 : 19;
      const space = H - first - step * (tiles.length - 1) - 10;
      tiles.forEach((t) => { t.style.minHeight = ''; });
      tiles.forEach((t) => {
        const art = $('.fit', t), cs = getComputedStyle(t); let other = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) * 2;
        if (narrow) other += t.firstElementChild.offsetHeight + parseFloat(cs.rowGap);
        size(art, Math.max(side ? 90 : H < 760 ? 100 : 150, space - other));
      });
      const tallest = Math.max(...tiles.map((t) => t.offsetHeight)), gap = Math.min(step, Math.floor((H - first - 10 - tallest) / (tiles.length - 1)));
      // only on a screen too small even for narrow edges do the cards share one position, so nothing is cut off
      const stacked = gap >= 6, height = stacked ? Math.max(tallest, Math.min(space, 540)) : tallest;
      tiles.forEach((t, i) => { t.style.minHeight = height + 'px'; t.style.top = (stacked ? first + i * gap : Math.min(first, H - height - 10)) + 'px'; });
      const lowest = parseFloat(tiles[tiles.length - 1].style.top), hold = Math.round(H * .14);
      tiles.forEach((t, i) => {
        const extra = lowest - parseFloat(t.style.top) + hold;
        t.style.marginBottom = extra + 'px'; if (tiles[i + 1]) tiles[i + 1].style.marginTop = -extra + 'px';
      });
    };
    onLayout.push(stackCards);
    // the moving drawings only run while their card is on screen
    const seen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)));
    tiles.forEach((t) => seen.observe(t));

    // on a computer, the service pictures lean gently toward the pointer
    if (!calm && matchMedia('(hover: hover)').matches) tiles.forEach((zone) => { const el = $('.fit', zone), deg = 5;
      zone.addEventListener('pointermove', (e) => { const r = zone.getBoundingClientRect(); el.style.setProperty('--tx', ((.5 - (e.clientY - r.top) / r.height) * deg).toFixed(2) + 'deg'); el.style.setProperty('--ty', (((e.clientX - r.left) / r.width - .5) * deg).toFixed(2) + 'deg'); });
      zone.addEventListener('pointerleave', () => { el.style.removeProperty('--tx'); el.style.removeProperty('--ty'); });
    });
    // cards stick to the screen, so the place to scroll to is worked out from the stack
    const goCraft = (i, behavior = 'smooth') => {
      const stack = $('.stack'), gap = parseFloat(getComputedStyle(stack).rowGap);
      scrollTo({ top: stack.getBoundingClientRect().top + scrollY + tiles.slice(0, i).reduce((sum, t) => sum + t.offsetHeight + gap, 0) - parseFloat(tiles[i].style.top), behavior });
    };
    tiles.forEach((t, i) => t.addEventListener('focusin', (e) => { try { if (e.target.matches(':focus-visible')) goCraft(i); } catch (err) { goCraft(i); } }));
