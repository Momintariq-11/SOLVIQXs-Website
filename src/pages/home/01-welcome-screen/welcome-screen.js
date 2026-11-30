  /* welcome-screen.js
     Home page welcome, "through the X". A click, key or scroll skips it. */
  const intro = $('.intro');
  if (intro && document.documentElement.classList.contains('intro-on')) {
    const words = $('.words', intro), small = $('small', words), letters = $$('span', words), last = letters[letters.length - 1], cut = $('.cut', intro), green = $('.green', intro);
    // outline of the growing X, one unit wide, centred
    const X = [[-.5,-.45],[-.22,-.45],[0,-.12],[.22,-.45],[.5,-.45],[.17,0],[.5,.45],[.22,.45],[0,.12],[-.22,.45],[-.5,.45],[-.17,0]];
    const part = (v) => Math.max(0, Math.min(1, v)), out = (p) => 1 - Math.pow(1 - p, 3), smooth = (p) => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    let frame = 0, over = false;
    const finish = () => { over = true; cancelAnimationFrame(frame); document.documentElement.classList.remove('intro-on'); intro.remove(); };
    // t is the time in seconds since the start
    const draw = (t) => {
      const W = innerWidth, H = innerHeight, fade = 1 - part((t - 1.35) / .25), hi = out(part((t - .1) / .5));
      small.style.opacity = hi * fade; small.style.transform = `translateY(${(1 - hi) * 14}px)`;
      letters.forEach((el, i) => { const p = out(part((t - .28 - i * .06) / .5)); el.style.transform = `translateY(${(1 - p) * 36}px)`; el.style.opacity = el === last ? (t < 1.35 ? p : 0) : p * fade; });
      if (t < 1.35) return;
      // the X glides to the middle, then grows until the whole screen is inside it
      const r = last.getBoundingClientRect(), glide = smooth(part((t - 1.35) / .45)), grow = part(t - 1.65);
      const cx = r.left + r.width / 2 + (W / 2 - r.left - r.width / 2) * glide, cy = r.top + r.height / 2 + (H / 2 - r.top - r.height / 2) * glide;
      const from = r.width * .98, size = from * Math.pow((W * 3 + H * 4.3 + 200) / from, Math.pow(grow, 1.7));
      const d = 'M' + X.map(([x, y]) => `${cx + x * size},${cy + y * size}`).join('L') + 'Z';
      cut.setAttribute('d', d); green.setAttribute('d', d); green.style.opacity = 1 - part((grow - .12) / .45);
    };
    const play = () => { if (over) return; const start = performance.now(); const run = (now) => { const t = (now - start) / 1000 * 1.8; if (t >= 2.7) return finish(); draw(t); frame = requestAnimationFrame(run); }; frame = requestAnimationFrame(run); };
    intro.addEventListener('click', finish);
    ['keydown', 'wheel', 'touchmove'].forEach((name) => addEventListener(name, () => { if (!over) finish(); }, { passive: true, once: true }));
    // wait briefly for the lettering, never long
    const sheet = $('#fonts'), listed = new Promise((r) => { if (!sheet || sheet.media === 'all') r(); else sheet.addEventListener('load', r); });
    Promise.race([listed.then(() => document.fonts.load('800 100px Orbitron')), new Promise((r) => setTimeout(r, 500))]).then(play, play);
  } else if (intro) intro.remove();
