  /* smooth-wheel-scroll.js
     Computers only: each wheel or trackpad push glides to its place. Phones keep their own scrolling. */
  if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let goal = 0, at = 0, run = 0, then = 0;
    const stop = () => { cancelAnimationFrame(run); run = 0; };
    const step = (now) => {
      at += (goal - at) * (1 - Math.exp(-Math.max(0, Math.min(now - then, 64)) / 110)); then = now;
      const done = Math.abs(goal - at) < .5; if (done) at = goal;
      scrollTo({ top: at, behavior: 'instant' }); run = done ? 0 : requestAnimationFrame(step);
    };
    // a box that scrolls by itself (the message field, a contents list) keeps the wheel while it has room
    const inner = (el, dy) => { for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY) && (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1)) return true; return false; };
    addEventListener('wheel', (e) => {
      // zooming and sideways swipes stay with the browser
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.documentElement.classList.contains('intro-on') || inner(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!run) { at = goal = scrollY; then = performance.now(); }
      goal = Math.max(0, Math.min(goal + e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1), document.documentElement.scrollHeight - innerHeight));
      if (!run) run = requestAnimationFrame(step);
    }, { passive: false });
    // a click or a key takes over at once
    ['mousedown', 'keydown', 'touchstart'].forEach((n) => addEventListener(n, stop, { passive: true }));
  }
