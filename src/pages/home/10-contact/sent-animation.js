    /* sent-animation.js
       When a message is sent: the fields fly into the middle, and the button's arrow flies after them and turns into the tick. */
    const flyToTick = (form, sent) => {
      const NS = 'http://www.w3.org/2000/svg', FLIGHT = 900;  // contact.css starts the circle and words when the flight ends
      const make = (tag, attrs, parent) => { const el = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)); parent.appendChild(el); return el; };
      const arrow = $('.arrow', form), box = form.getBoundingClientRect(), a = arrow.getBoundingClientRect(), m = $('svg', sent).getBoundingClientRect();
      // both places measured from the form's corner
      const from = { x: a.left + a.width / 2 - box.left, y: a.top + a.height / 2 - box.top }, to = { x: m.left + m.width / 2 - box.left, y: m.top + m.height / 2 - box.top };

      // every field and the button are drawn into the place where the tick will be
      [...form.children].filter((el) => el !== sent && el.getClientRects().length).forEach((el, i) => {
        const r = el.getBoundingClientRect(), dx = to.x - (r.left + r.width / 2 - box.left), dy = to.y - (r.top + r.height / 2 - box.top);
        el.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.05)`, opacity: 0 }],
          { duration: 520, delay: i * 55, easing: 'cubic-bezier(.55,0,.75,.25)', fill: 'forwards' });
      });

      // the way there: out to the right from the button, then up and round into the middle, leaving a short trail
      const trail = make('svg', { class: 'trail', 'aria-hidden': 'true' }, form);
      const way = make('path', { d: `M${from.x} ${from.y}C${from.x + box.width * .34} ${from.y} ${to.x + box.width * .34} ${to.y + 30} ${to.x} ${to.y}` }, trail);
      const length = way.getTotalLength();
      way.style.strokeDasharray = `${length * .22} ${length * 2}`;
      const fly = make('svg', { class: 'flyer', viewBox: '0 0 84 84', 'aria-hidden': 'true' }, form), shaft = make('path', {}, fly), point = make('path', {}, fly);
      arrow.style.visibility = 'hidden';

      // the same three corners, first as the head of the arrow, at the end as the tick
      const ARROW = [[46, 28], [60, 42], [46, 56]], TICK = [[26, 43], [37, 54], [58, 31]];
      const mix = (p, q, k) => `${p[0] + (q[0] - p[0]) * k} ${p[1] + (q[1] - p[1]) * k}`;
      const smooth = (v) => v * v * (3 - 2 * v);
      const draw = (p) => {
        const at = smooth(p) * length, here = way.getPointAtLength(at), near = way.getPointAtLength(Math.max(0, at - 2)), ahead = way.getPointAtLength(Math.min(length, at + 2));
        const heading = Math.atan2(ahead.y - near.y, ahead.x - near.x) * 180 / Math.PI;
        const turn = smooth(clamp((p - .52) / .48));  // 0 = still an arrow, 1 = a tick
        const size = .46 + .54 * p + .3 * Math.sin(Math.PI * p);
        fly.style.transform = `translate(${here.x - 42}px,${here.y - 42}px) rotate(${heading * (1 - turn)}deg) scale(${size})`;
        // white on the dark button, green as soon as it has left it
        fly.style.stroke = `color-mix(in srgb, #13C98A ${Math.round(clamp(p / .14) * 100)}%, #fff)`;
        point.setAttribute('d', `M${mix(ARROW[0], TICK[0], turn)}L${mix(ARROW[1], TICK[1], turn)}L${mix(ARROW[2], TICK[2], turn)}`);
        shaft.setAttribute('d', `M${mix([24, 42], TICK[1], turn)}L${mix(ARROW[1], TICK[1], turn)}`);
        shaft.style.opacity = 1 - turn;
        way.style.strokeDashoffset = length * .22 - at;
        trail.style.opacity = .45 * (1 - turn);
      };
      const done = () => { fly.remove(); trail.remove(); };
      let first = 0;
      const step = (now) => { first = first || now; const p = Math.min((now - first) / FLIGHT, 1); draw(p); if (p < 1) requestAnimationFrame(step); else done(); };
      draw(0); requestAnimationFrame(step);
      setTimeout(done, FLIGHT + 120);  // tidy up even if the screen was not being drawn
    };
