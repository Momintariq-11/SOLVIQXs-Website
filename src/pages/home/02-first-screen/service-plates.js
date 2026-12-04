  /* service-plates.js
     First screen: the turning wheel of service plates. Service names, colours and lines are here. */
    /* ---------- first page: the turning wheel of service plates ---------- */
    // EDIT: services shown on the turning plates
    const offer = [['iOS & Android apps', 'phone'], ['Mac & Windows software', 'laptop'], ['Websites', 'globe'], ['Web apps & SaaS', 'layers'], ['AI automation', 'spark'], ['Branding & design', 'pen'], ['Digital marketing', 'horn']];
    // each plate: colour, text colour, one line about the service (company colours only)
    const PLATE = {
      phone: ['#D6F5E8', '#0E1318', 'Apps for iPhone, Android and foldables, from design to the store.'],
      laptop: ['#0E1318', '#FFFFFF', 'Point of sale, stock and accounts on Mac and Windows.'],
      globe: ['#FFFFFF', '#0E1318', 'Fast, distinctive sites that turn visitors into enquiries.'],
      layers: ['#E1E7E8', '#0E1318', 'Platforms, dashboards, ledgers and management systems.'],
      spark: ['#087A55', '#FFFFFF', 'Automation that reads, records and reports for your team.'],
      pen: ['#AFEBD2', '#0E1318', 'Logo, identity, packaging and video that stay consistent.'],
      horn: ['#1F2B32', '#FFFFFF', 'Google, Meta, email and social campaigns with clear reports.'],
    };
    const wheel = $('#fan'), area = $('.a3'), small = matchMedia('(max-width: 699px)'), pointer = matchMedia('(hover: hover)');
    let plates = [], radius = 1400, gap = 220, loop = 3080, travel = 0, held = false, away = false, then = 0, seenW = 0, seenH = 0;
    const plate = (i) => { const [t, k] = offer[i % offer.length], [c, ink, text] = PLATE[k]; return `<span style="--c:${c};--ink:${ink}"><b>${t}<small>${text}</small></b></span>`; };
    // every plate sits on the same arc, upright to the curve
    const place = () => plates.forEach((el, i) => {
      const along = (((i * gap + travel) % loop) + loop) % loop - loop / 2, a = along / radius;
      el.style.transform = `translate(${radius * Math.sin(a)}px,${radius * (1 - Math.cos(a))}px) rotate(${a}rad)`;
    });
    // size the plates around their text, then bend the arc only as far as keeps every plate whole
    const deal = () => {
      seenW = innerWidth; seenH = innerHeight; area.style.minHeight = '';
      // plates keep their full size however long the description is: its extra lines are not counted against them
      const lead = $('.hero .lead'), extra = lead.offsetHeight - parseFloat(getComputedStyle(lead).lineHeight);
      const W = area.clientWidth, H = area.clientHeight, tight = H + extra < 330, compact = tight || small.matches;
      const w = small.matches ? 172 : Math.round(Math.min(Math.max(W * .14, tight ? 202 : 178), 214));
      area.classList.toggle('tight', tight);
      area.style.setProperty('--t', (compact ? 13 : 15) + 'px'); area.style.setProperty('--d', (compact ? 11.5 : 12.5) + 'px'); area.style.setProperty('--w', w + 'px');
      wheel.innerHTML = offer.map((_, i) => plate(i)).join(''); wheel.classList.add('measure');
      const h = Math.max(...$$('b', wheel).map((el) => el.offsetHeight)) + 4;
      wheel.classList.remove('measure'); area.style.setProperty('--h', h + 'px');
      // very short screens: the front page grows a little instead of cutting the plates
      if (H < h + 90) area.style.minHeight = h + 90 + 'px';
      const room = Math.max(H, h + 90) - 40 - h, half = W / 2;
      // how far a plate at the edge of the screen hangs below the one in the middle
      const dipAt = (r) => { const a = Math.asin(Math.min(1, half / r)); return r * (1 - Math.cos(a)) + (w * Math.sin(a) + h * Math.cos(a) - h) / 2; };
      gap = w * 1.12; radius = Math.max(half * 1.25, 400); while (dipAt(radius) > room) radius *= 1.04;
      const n = offer.length * Math.ceil((2 * radius * Math.asin(Math.min(1, (half + w) / radius)) + gap) / (offer.length * gap));
      loop = n * gap; radius = Math.max(radius, loop / 2 / 1.45); area.style.setProperty('--R', radius + 'px');
      area.style.setProperty('--top', Math.max(34, Math.round((Math.max(H, h + 90) - h - dipAt(radius)) * .45)) + 'px');
      wheel.innerHTML = Array.from({ length: n }, (_, i) => plate(i)).join(''); plates = $$('span', wheel); place();
    };
    deal(); document.fonts.ready.then(deal); document.fonts.addEventListener('loadingdone', deal);
    addEventListener('resize', () => { if (innerWidth !== seenW || (pointer.matches && Math.abs(innerHeight - seenH) > 90)) deal(); });
    // it holds under a mouse pointer on a computer, and under a resting finger on a phone
    const tick = (now) => {
      const dt = Math.min((now - then) / 1000, .05); then = now;
      if (!held && !away && !(pointer.matches && wheel.querySelector('span:hover'))) { travel += dt * 42; place(); }
      requestAnimationFrame(tick);
    };
    if (!calm) requestAnimationFrame(tick);
    area.addEventListener('touchstart', (e) => { held = true; e.target.closest('span')?.classList.add('touched'); }, { passive: true });
    ['touchend', 'touchcancel'].forEach((name) => area.addEventListener(name, (e) => {
      if (e.touches.length) return;
      held = false; $$('.touched', wheel).forEach((el) => el.classList.remove('touched'));
    }, { passive: true }));
    new IntersectionObserver(([e]) => { away = !e.isIntersecting; }).observe($('.hero'));
