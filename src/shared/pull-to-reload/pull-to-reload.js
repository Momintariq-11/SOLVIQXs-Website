  /* pull-to-reload.js
     Touch screens: pulling the page down at the very top brings out the SX mark. Letting go far enough reloads the page;
     letting go early, or having no connection, sends the mark back up. The mark takes the top bar's place while it is out. */
  if (touch) {
    const box = document.createElement('div');
    box.className = 'pull'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div><svg viewBox="0 0 398 241"><path fill="#DCE1E4" d="M122.3 10H270.7L270.3 11.7L221.3 57.7H139L122.7 73.3L204.7 157.7L154.7 205L127.3 230.7L11.7 230.3L23.3 218L59 185H111.7L139.7 158.3L55 74.7V73Z"/><path fill="#13C98A" d="M308.3 10H385.7V11.3L308 83L269.3 118.7L234 80.7ZM142.7 74H211L358 228.7L359 229.3L358 230.7H293.3L143 75.7Z"/></svg></div>'; document.body.appendChild(box);
    const disc = box.firstChild, FAR = 80;  // how far the eased pull must go to count
    let y0 = null, pull = 0, busy = false, ok = false, prev = 0;
    const move = (p, glide) => {
      disc.style.transition = glide ? 'transform .4s var(--e), opacity .3s' : 'none';
      disc.style.transform = `translateY(${Math.min(p, 1.15) * 84 - 84}px) scale(${.55 + .45 * Math.min(p, 1)})`;
      disc.style.opacity = Math.min(1, p * 1.6);
      header.style.transition = glide ? 'opacity .3s' : 'none'; header.style.opacity = 1 - Math.min(p, 1) * .92;  // the bar gives way to the mark
    };
    const back = () => { busy = false; box.classList.remove('loading', 'denied'); pull = 0; move(0, true); };
    // a box that scrolls by itself keeps the gesture while it is not at its top
    const scrolls = (el) => { for (; el && el !== document.body; el = el.parentElement) if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollTop > 0) return true; return false; };
    addEventListener('touchstart', (e) => {
      ok = !busy && e.touches.length === 1 && !header.classList.contains('open') && !document.documentElement.classList.contains('intro-on') && !scrolls(e.target);
      prev = e.touches[0].clientY; y0 = ok && scrollY <= 0 ? prev : null; pull = 0;
    }, { passive: true });
    addEventListener('touchmove', (e) => {
      const y = e.touches[0].clientY;
      // a swipe up the page that reaches the top carries straight on into the pull
      if (y0 === null && ok && scrollY <= 0 && e.touches.length === 1 && y > prev) y0 = prev;
      prev = y;
      if (y0 === null) return;
      const dy = y - y0;
      if (dy <= 0 || scrollY > 0 || e.touches.length > 1) { y0 = null; if (pull) back(); return; }
      if (e.cancelable) e.preventDefault();  // the page stays still; only the mark moves
      pull = dy * .55; move(pull / FAR);
    }, { passive: false });
    addEventListener('touchend', () => {
      ok = false;
      if (y0 === null) return;
      y0 = null;
      if (pull < FAR) return back();
      if (!navigator.onLine) { box.classList.add('denied'); return void setTimeout(back, 700); }  // no connection: nothing to load
      busy = true; box.classList.add('loading'); move(1, true);
      setTimeout(() => location.reload(), 450); setTimeout(back, 12000);  // if the reload has not started by then, the mark returns
    });
    addEventListener('touchcancel', () => { y0 = null; if (!busy && pull) back(); });
  }
