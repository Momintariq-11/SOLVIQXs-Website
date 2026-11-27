/* SOLVIQX: the behaviour of every page. Parts for the home and policy pages only run where their elements exist.

   WHERE TO CHANGE THINGS (search for "EDIT:")
     front page plates ......... offer and PLATE: names, colours, one line each
     questions and answers ..... FAQ (also copy changes into index.html, for search engines)
     "What do you need?" ....... the list after need.innerHTML
     email the form opens ...... mailto
     sample pictures on cards .. ART and the app screens above it
*/
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const header = $('header'), footer = $('footer'), main = $('main'), navBox = $('header nav'), links = $$('header nav a'), burger = $('.burger');

  /* ---------- liquid glass: a map that bends the page along the edges of the top bar ---------- */
  const refracts = !!window.chrome && !/iP(hone|ad|od)/.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'url(#liquid)');
  const glassMap = () => {
    const w = header.offsetWidth, h = header.offsetHeight, r = innerWidth <= 900 ? 17 : 18, edge = 19;
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const qx = Math.abs(x + .5 - w / 2) - (w / 2 - r), qy = Math.abs(y + .5 - h / 2) - (h / 2 - r);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy);
      const depth = r - (len + Math.min(Math.max(qx, qy), 0));          // distance in from the edge
      let nx = 0, ny = 0; if (len > 0) { nx = ox / len; ny = oy / len; } else if (qx > qy) nx = 1; else ny = 1;
      const k = Math.pow(Math.max(0, 1 - Math.max(depth, 0) / edge), 2), i = (y * w + x) * 4;
      img.data[i] = 128 - Math.sign(x - w / 2) * nx * k * 127; img.data[i + 1] = 128 - Math.sign(y - h / 2) * ny * k * 127; img.data[i + 2] = 128; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const m = $('#lmap'); m.setAttribute('width', w); m.setAttribute('height', h); m.setAttribute('href', c.toDataURL());
  };
  if (refracts) {
    // the filter that does the bending (added here so the pages do not each carry a copy)
    document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="liquid" x="0" y="0" width="100%" height="100%" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage id="lmap" x="0" y="0" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="40" xChannelSelector="R" yChannelSelector="G" result="d0"/><feColorMatrix in="d0" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="c0"/><feDisplacementMap in="SourceGraphic" in2="map" scale="43" xChannelSelector="R" yChannelSelector="G" result="d1"/><feColorMatrix in="d1" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="c1"/><feDisplacementMap in="SourceGraphic" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G" result="d2"/><feColorMatrix in="d2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="c2"/><feBlend mode="screen" in="c0" in2="c1" result="c01"/><feBlend mode="screen" in="c01" in2="c2"/></filter></svg>`);
    header.classList.add('refract');
  }

  /* ---------- the big words: natural letter shapes, sized to run almost edge to edge ---------- */
  const megas = $$('.mega');
  const fitMega = () => megas.forEach((m) => {
    const t = m.firstElementChild, W = m.clientWidth; t.style.letterSpacing = '0px'; t.style.fontSize = '100px';
    const per = t.getComputedTextLength() / 100, size = Math.min(W * .95 / per, W * .19), gap = Math.max(0, Math.min((W * .95 - per * size) / t.textContent.length, size * .36));
    t.style.fontSize = size + 'px'; t.style.letterSpacing = gap + 'px'; t.setAttribute('y', size * .72);
    m.style.height = size * .67 + 'px'; m.closest('section').style.setProperty('--mh', size * .67 + 'px');
  });
  document.fonts.load('700 100px "IBM Plex Sans"').then(fitMega, fitMega);

  /* ---------- the gliding highlight ---------- */
  const glide = (box, current) => {
    const mark = document.createElement('i'); mark.className = 'slide'; mark.setAttribute('aria-hidden', 'true'); box.appendChild(mark);
    let shown = null;
    const go = (el) => {
      if (shown && shown !== el) shown.classList.remove('sel');
      mark.classList.toggle('still', !shown); shown = el; mark.classList.toggle('on', !!el); if (!el) return;
      el.classList.add('sel'); Object.assign(mark.style, { width: el.offsetWidth + 'px', height: el.offsetHeight + 'px', translate: `${el.offsetLeft}px ${el.offsetTop}px` });
    };
    const rest = () => go(current());
    box.addEventListener('pointerover', (e) => { const el = e.target.closest('a, button'); if (el && e.pointerType === 'mouse') go(el); });
    box.addEventListener('pointerleave', rest);
    box.addEventListener('focusin', (e) => { try { if (e.target.matches(':focus-visible')) go(e.target); } catch (err) { go(e.target); } });
    box.addEventListener('focusout', rest);
    box.addEventListener('click', (e) => { const el = e.target.closest('a, button'); if (el) go(el); });
    return { go, rest, again: () => { if (shown) shown.classList.remove('sel'); shown = null; rest(); } };
  };
  // after a menu click the highlight stays on the chosen page while the screen scrolls there
  let chosen = null, unlock;
  const menu = glide(navBox, () => chosen || $('header nav a.on'));
  const release = (ms) => { clearTimeout(unlock); unlock = setTimeout(() => { chosen = null; if (!navBox.matches(':hover')) menu.rest(); }, ms); };
  navBox.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { chosen = a; release(900); } });

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); else if (e.boundingClientRect.top > 0) e.target.classList.remove('in'); }), { threshold: .1 });
  $$('.rise, .what').forEach((el) => io.observe(el));

  // each page type adds its own work to these
  const onLayout = [], onScroll = [], onResize = [];

  /* ================= home page ================= */
  if ($('.hero')) {
    /* ---------- drawings ---------- */
    const icon = (d) => `<svg viewBox="0 0 24 24">${d}</svg>`;
    const I = {
      home: '<path d="M4 11l8-7 8 7v9H4z"/>', bag: '<path d="M6 8h12l-1 12H7zM9 8a3 3 0 016 0"/>', heart: '<path d="M12 20s-7-4.500-7-10a4 4 0 017-2.500A4 4 0 0119 10c0 5.500-7 10-7 10z"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M5 20c1-4 4-5.500 7-5.500s6 1.500 7 5.500"/>', search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>', bell: '<path d="M6 17V11a6 6 0 0112 0v6l1.500 1.500h-15zM10 21h4"/>',
      call: '<path d="M6 4h4l1.500 5-2.500 1.500a12 12 0 005 5L15.500 13l4.500 1.500v4a2 2 0 01-2 2A15 15 0 014 6a2 2 0 012-2z"/>',
      doc: '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h6M10 16h6"/>', book: '<path d="M5 4h13v16H7a2 2 0 01-2-2zM9 4v16"/>', box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>', send: '<path d="M21 3L3 10.500l7 3 3 7zM10 13.500L21 3"/>',
    };
    const plant = (pot = '#0E1318', h = 0) => {
      const leaf = (x, y, rx, ry, r, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${c}"/>`;
      const sets = [
        [[30,44,13,25,-34],[70,40,13,27,32],[50,26,12,25,0],[36,64,9,20,-60],[66,62,9,20,56]],
        [[42,38,7,34,-14],[56,34,7,38,6],[68,50,6,28,28],[30,52,6,28,-34],[50,56,6,24,-2]],
        [[32,50,17,14,-20],[66,44,18,15,18],[50,28,16,15,0],[40,68,14,11,-8],[64,68,14,11,12]],
      ];
      return `<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 92V40" stroke="#087A55" stroke-width="2.500"/>${sets[h % 3].map((l, i) => leaf(...l, i % 2 ? '#0FA873' : '#13C98A')).join('')}<path d="M30 84h40l-6 34H36z" fill="${pot}"/><rect x="27" y="80" width="46" height="8" rx="4" fill="${pot}"/></svg>`;
    };
    const status = `<div class="sb"><span>9:41</span><svg viewBox="0 0 52 12" aria-hidden="true"><path d="M1 9h2v2H1zM5 7h2v4H5zM9 4h2v7H9zM13 1h2v10h-2zM25 11l-5-6a7.500 7.500 0 0110 0z"/><rect x="35" y="1.500" width="13" height="9" rx="2.500"/><path d="M49.500 4v4c1.500-.5 1.500-3.500 0-4z"/></svg></div>`;

    /* app screens */
    const tabbar = `<div class="tabbar">${[['home','Home'],['bag','Shop'],['heart','Saved'],['user','Me']].map(([i, t]) => `<span>${icon(I[i])}${t}</span>`).join('')}</div>`;
    const shopApp = `<div class="app">${status}<div class="pad">
      <div class="row"><div><div class="muted">Good morning, Sara</div><div class="title">Find your plant</div></div><div class="round">${icon(I.bell)}</div></div>
      <div class="search">${icon(I.search)}Search plants and pots</div>
      <div class="cats"><span>All</span><span>Indoor</span><span>Outdoor</span><span>Pots</span></div>
      <div class="feature"><div><b>Low-light<br>favourites</b><span>Shop now</span></div>${plant('#F8F8F8', 0).replace('<svg ', '<svg height="112" ')}</div>
      <div class="grid2">${[['Snake plant','Rs 1,450',1],['Monstera','Rs 2,400',0]].map(([n, p, k]) => `<div class="prod"><div class="pic">${plant('#0E1318', k)}</div><b>${n}</b><div class="row"><span class="muted">${p}</span><span class="plus">+</span></div></div>`).join('')}</div>
      </div>${tabbar}</div>`;
    const trackApp = `<div class="app">${status}<div class="pad" style="padding-top:4px">
      <div class="row"><div class="round">‹</div><b style="font-size:14px">Order #318</b><div class="round">${icon(I.bell)}</div></div>
      <div class="map"><svg viewBox="0 0 296 272" preserveAspectRatio="xMidYMid slice"><g stroke="#fff" stroke-width="11" fill="none"><path d="M-10 60H310M-10 150H310M-10 228H310M52 -10V290M150 -10V290M244 -10V290M-10 10L310 260"/></g><g fill="#D3E7DD"><rect x="68" y="78" width="66" height="54" rx="8"/><rect x="168" y="166" width="58" height="44" rx="8"/><rect x="168" y="14" width="58" height="30" rx="8"/></g><path d="M52 228V150H150V60H228" stroke="#13C98A" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="228" r="9" fill="#0E1318"/><circle cx="150" cy="108" r="15" fill="#13C98A" opacity=".3"/><circle cx="150" cy="108" r="8" fill="#13C98A" stroke="#fff" stroke-width="3"/><circle cx="228" cy="60" r="10" fill="#0E1318" stroke="#fff" stroke-width="3"/></svg></div>
      <div class="sheet"><div class="row"><div><div class="muted">Arriving in</div><div class="title">12 minutes</div></div><span class="plus" style="width:auto;padding:0 10px;height:28px;background:#13C98A;color:#0E1318;font-size:11px">On the way</span></div>
        <div class="track"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div>
        <div class="person"><div class="ava">H</div><div style="flex:1"><b>Hamza</b><div class="muted">Your rider</div></div><div class="round">${icon(I.call)}</div></div></div>
      <div class="items"><div class="row"><span>Monstera, medium</span><b>Rs 2,400</b></div><div class="row"><span>Ceramic pot</span><b>Rs 900</b></div></div>
      </div></div>`;
    const duoApp = `<div class="pane2">
      <div style="display:flex;flex-direction:column;gap:12px;min-height:0"><div><div class="muted">Leafhaus owner app</div><div class="title" style="font-size:24px">Today at a glance</div></div>
        <div class="card" style="background:#0E1318;color:#fff"><div style="opacity:.65">Sales today</div><div class="big" style="color:#13C98A">Rs 36,750</div><div style="opacity:.65">21 orders</div></div>
        <div class="card" style="flex:1"><b>This week</b><div class="bars">${[44,58,52,74,66,92,80].map((h) => `<i style="height:${h}%"></i>`).join('')}</div></div></div>
      <div class="card" style="display:flex;flex-direction:column;gap:9px;margin-left:8px"><div class="row"><b>Live orders</b><span class="muted">View all</span></div>
        ${[['#318','Sara A.','On the way'],['#317','Bilal K.','Packing'],['#316','Hina R.','Delivered'],['#315','Usman T.','Delivered'],['#314','Ayesha M.','Delivered'],['#313','Danish S.','Delivered']].map(([o, n, s], i) => `<div class="row" style="padding:10px 12px;border-radius:14px;background:#F8F8F8"><div><b>${o} · ${n}</b><div class="muted">${s}</div></div><span style="width:10px;height:10px;border-radius:50%;background:${i < 2 ? '#13C98A' : '#CBD2D6'}"></span></div>`).join('')}</div></div>`;

    /* devices */
    const keys = (list) => list.map(([side, top, h]) => `<i class="key" style="${side}:-3px;top:${top}px;height:${h}px"></i>`).join('');
    const iphone = (screen) => `<div class="ip">${keys([['left',108,30],['left',164,58],['left',232,58],['right',186,92],['right',392,48]])}<div class="bz"><div class="scr">${screen}</div></div><span class="island"></span></div>`;
    const galaxy = (screen) => `<div class="s26">${keys([['right',138,100],['right',264,58]])}<div class="bz"><div class="scr">${screen}</div></div><span class="punch"></span></div>`;
    const duo = (screen) => `<div class="duo"><i class="hinge" style="top:-3px"></i><i class="hinge" style="bottom:-3px"></i><div class="bz"><div class="scr">${screen}</div></div></div>`;
    const at = (x, y, s, html, extra = '', r = 0) => `<div class="at ${extra}" style="left:${x}px;top:${y}px"><div style="transform:scale(${s}) rotate(${r}deg);transform-origin:0 0">${html}</div></div>`;

    /* desktop software on a Mac and a Windows laptop */
    const mac = (screen) => `<div class="mac"><div class="lid"><div class="scr">${screen}</div></div><span class="notch"></span><i class="base"></i></div>`;
    const winlap = (screen) => `<div class="win"><div class="lid"><div class="scr">${screen}</div></div><i class="base"></i></div>`;
    const posApp = `<div class="pos"><div class="menubar"><b>Leafhaus POS</b><span>File</span><span>Edit</span><span>View</span><span class="sp">9:41</span></div><div class="pos-body">
      <aside><span class="lights"><i></i><i></i><i></i></span>${['Sell','Orders','Products','Customers','Reports'].map((t, i) => `<span class="${i ? '' : 'on'}">${t}</span>`).join('')}</aside>
      <div class="pos-grid">${[['Snake plant','1,450',1],['Monstera','2,400',0],['Palm','1,900',1],['Fiddle fig','3,200',2],['Pothos','850',2],['Aloe','700',1]].map(([n, p, k]) => `<div>${plant('#0E1318', k)}<b>${n}</b><small>Rs ${p}</small></div>`).join('')}</div>
      <div class="pos-cart"><b>Current sale</b>${[['Monstera','2,400'],['Snake plant','1,450'],['Ceramic pot','900']].map(([n, p]) => `<div class="row"><span>${n}</span><b>${p}</b></div>`).join('')}<div class="row total"><span>Total</span><b>Rs 4,750</b></div><em>Charge Rs 4,750</em></div></div></div>`;
    const stockApp = `<div class="wapp"><div class="wbar"><b>Leafhaus Stock</b><span>─□✕</span></div><div class="wtabs"><span class="on">Stock</span><span>Purchases</span><span>Accounts</span><span>Reports</span></div>
      <div class="wtable"><div class="th"><span>Item</span><span>Code</span><span>In stock</span><span>Value</span></div>${[['Monstera','LH-014',36,'86,400'],['Snake plant','LH-002',19,'27,550'],['Fiddle fig','LH-021',8,'25,600'],['Ceramic pot','LH-110',12,'10,800'],['Pothos','LH-007',44,'37,400'],['Palm','LH-018',15,'28,500']].map((r) => `<div>${r.map((c) => `<span>${c}</span>`).join('')}</div>`).join('')}</div>
      <div class="wstat"><span>6 items</span><span>All changes saved</span></div><div class="task"><i></i><i></i><i></i><i></i><i></i><span>9:41</span></div></div>`;

    const SX = (a, b) => `<svg viewBox="0 0 398 241" aria-hidden="true"><path fill="${a}" d="M122.3 10H270.7L270.3 11.7L221.3 57.7H139L122.7 73.3L204.7 157.7L154.7 205L127.3 230.7L11.7 230.3L23.3 218L59 185H111.7L139.7 158.3L55 74.7V73Z"/><path fill="${b}" d="M308.3 10H385.7V11.3L308 83L269.3 118.7L234 80.7ZM142.7 74H211L358 228.7L359 229.3L358 230.7H293.3L143 75.7Z"/></svg>`;

    /* boards */
    const nodes = (x, y, i, t, s) => `<div class="node" style="left:${x}px;top:${y}px"><i>${icon(I[i])}</i><div><b>${t}</b><small>${s}</small></div></div>`;
    // EDIT: the sample picture on each capability card, matched by data-art="..." in index.html
    const ART = {
      saas: () => `<div class="glass-app"><div class="ga-side gl">${SX('#fff', '#13C98A')}${['Overview','Ledger','Orders','Inventory','Customers','Reports'].map((t, i) => `<span class="${i ? '' : 'on'}">${t}</span>`).join('')}</div>
        <div class="ga-main"><div class="ga-top"><b>Business overview</b><span>+ New entry</span></div>
        <div class="gl"><div class="dim">Balance</div><div class="big">Rs 264,450</div><svg viewBox="0 0 300 80" preserveAspectRatio="none"><path d="M0 70C30 62 45 66 70 52S120 58 148 38S196 48 222 26S270 22 300 6V80H0Z" fill="rgba(19,201,138,.25)"/><path d="M0 70C30 62 45 66 70 52S120 58 148 38S196 48 222 26S270 22 300 6" fill="none" stroke="#6FF0BE" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg></div>
        <div class="gl"><div class="dim" style="margin-bottom:4px">Ledger</div>${[['Invoice 1042','+48,000',1],['Supplier payment','−21,500'],['Counter sales','+36,750',1],['Utility bill','−9,400']].map(([a, b, c]) => `<div class="led"><span>${a}</span><em class="${c ? 'in' : ''}">${b}</em></div>`).join('')}</div>
        <div class="gl"><div class="dim">Where the money goes</div><svg viewBox="0 0 320 120" preserveAspectRatio="none"><g fill="none" stroke="#13C98A" stroke-opacity=".55"><path d="M8 60C90 60 90 16 200 16" stroke-width="26"/><path d="M8 66C90 66 100 54 200 54" stroke-width="16" stroke-opacity=".4"/><path d="M8 70C90 70 100 82 200 82" stroke-width="10" stroke-opacity=".3"/><path d="M8 74C90 74 100 106 200 106" stroke-width="6" stroke-opacity=".22"/></g><rect x="2" y="42" width="8" height="38" rx="3" fill="#6FF0BE"/><g fill="#EFF5F3" font-size="11" font-family="Plus Jakarta Sans,sans-serif"><text x="208" y="20">Stock</text><text x="208" y="58">Salaries</text><text x="208" y="86">Rent</text><text x="208" y="110">Savings</text></g></svg></div>
        <div class="gl"><div class="dim" style="margin-bottom:8px">Stock levels</div>${[['Monstera',72],['Snake plant',38],['Ceramic pots',16]].map(([n, v]) => `<div class="row"><span>${n}</span><b>${v}%</b></div><div class="meter"><i style="width:${v}%"></i></div>`).join('')}</div></div></div>`,
      website: () => `<div class="site"><div class="chrome"><i></i><i></i><i></i><span>leafhaus.example</span></div>
        <div class="nav"><b>Leafhaus</b><div><a>Shop</a><a>Plant care</a><a>Workshops</a><a>Visit us</a></div><span>Basket · 2</span></div>
        <div class="site-hero"><div><h4>Bring the<br><i>outside</i> in.</h4><p>Healthy house plants, potted by hand and delivered with a care guide that actually helps.</p><div class="go"><span>Shop plants</span><span>Take the quiz</span></div></div><div class="arch">${plant('#F8F8F8', 0)}<div class="tag">Monstera<small>Rs 2,400</small></div></div></div>
        <div class="shelf">${[['Snake plant','Rs 1,450',1],['Fiddle fig','Rs 3,200',2],['Palm','Rs 1,900',1],['Pothos','Rs 850',2]].map(([n, p, k]) => `<div><span class="pic">${plant('#0E1318', k)}</span><span><b>${n}</b><small>${p}</small></span></div>`).join('')}</div></div>`,
      ai: () => `<div class="ai"><svg viewBox="0 0 900 580"><path d="M250 150C330 150 330 270 372 280"/><path d="M250 430C330 430 330 320 372 305"/><path d="M528 262C590 250 560 100 650 96"/><path d="M542 290H650"/><path d="M528 322C590 340 560 484 650 484"/></svg>
        <div class="core"><div><b>AI</b><span>reads &amp; decides</span></div></div>
        ${nodes(20,108,'doc','Invoice arrives','PDF or photo')}${nodes(20,388,'send','Customer order','Form or email')}${nodes(644,54,'book','Ledger updated','Entry recorded')}${nodes(644,248,'box','Stock adjusted','Counts stay right')}${nodes(644,442,'bell','Report sent','Summary each week')}</div>`,
      brand: () => `<div class="brand"><div class="mark">${SX('#fff', '#13C98A')}</div><div class="sw"><i style="background:#0E1318"></i><i style="background:#13C98A"></i><i style="background:#087A55"></i><i style="background:#BDEEDA"></i><i style="background:#F8F8F8"></i></div><div class="type"><b>Aa</b><span>A clear type system for every screen and print</span></div></div>`,
      marketing: () => `<div class="mkt">
        <div class="box ad" style="left:10px;top:16px;width:470px"><div class="lab"><i></i>Google Ads · Search</div><div class="q">${'<span>⌕</span>'}plant shop near me</div><div style="margin-top:13px"><small><b style="color:#0E1318">Sponsored</b> · leafhaus.example</small><b class="l">Healthy house plants, delivered</b><small style="font-size:12.5px;color:#56616A">Hand-potted plants with a free care guide. Order today.</small></div></div>
        <div class="box post" style="right:10px;top:36px;width:344px"><div class="lab"><i></i>Meta Ads · Feed</div><div class="row" style="justify-content:flex-start"><div class="ava">L</div><div><b>Leafhaus</b><div class="muted">Sponsored</div></div></div><div class="pic"><em>Green looks<br>good on you.</em>${plant('#F8F8F8', 2)}</div><div class="row"><span><b>Free delivery</b><br><span class="muted">leafhaus.example</span></span><span class="shop">Shop now</span></div></div>
        <div class="box" style="left:40px;top:216px;width:440px"><div class="lab"><i></i>Email campaign</div>${[['Your care guide is here','Three habits that keep plants happy','9:12'],['New arrivals this week','Fiddle figs are back in stock','Tue']].map(([t, s, d]) => `<div class="mail"><div class="ava">L</div><b>${t}</b><span class="muted">${d}</span><small>${s}</small></div>`).join('')}</div>
        <div class="box" style="left:10px;top:428px;width:520px"><div class="lab"><i></i>Sample report</div><div class="row" style="align-items:flex-end"><div class="stat"><div><span class="muted">Reach</span><b>48.2k</b></div><div><span class="muted">Clicks</span><b>3,150</b></div><div><span class="muted">Leads</span><b>214</b></div></div><svg width="150" height="62" viewBox="0 0 150 62"><path d="M2 56C26 50 34 54 52 40S88 42 104 24S132 18 148 6" fill="none" stroke="#13C98A" stroke-width="3.500" stroke-linecap="round"/></svg></div></div></div>`,
      mobile: () => at(103, 8, .78, duo(duoApp)) + at(34, 190, .86, iphone(shopApp), 'float') + at(504, 190, .86, galaxy(trackApp), 'float'),
      desktop: () => at(180, 0, 1, mac(posApp)) + at(0, 244, 1, winlap(stockApp)),
    };

    /* draw every mock-up at its design size, then scale it to the space available */
    const fits = $$('.fit');
    fits.forEach((el) => { el.innerHTML = `<div class="cv" style="width:${el.dataset.w}px;height:${el.dataset.h}px">${ART[el.dataset.art]()}</div>`; });
    const size = (el, maxH = Infinity) => {
      const w = el.clientWidth; if (!w) return;
      const s = Math.min(w / el.dataset.w, maxH / el.dataset.h, 1), cv = el.firstElementChild;
      cv.style.transform = `scale(${s})`; cv.style.left = (w - el.dataset.w * s) / 2 + 'px'; el.style.height = el.dataset.h * s + 'px';
    };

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
      const W = area.clientWidth, H = area.clientHeight, tight = H < 330, compact = tight || small.matches;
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
    deal(); document.fonts.ready.then(deal);
    addEventListener('resize', () => { if (innerWidth !== seenW || Math.abs(innerHeight - seenH) > 90) deal(); });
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

    /* ---------- FAQs by topic ---------- */
    // EDIT: questions and answers, grouped by tab. Format: ['Question', 'Answer'],
    const FAQ = {
      'Products': [
        ['What kind of products do you build?', 'iOS and Android apps, Mac and Windows software, websites, web apps and SaaS products including ledgers and management systems, AI solutions, and the branding and marketing around them.'],
        ['Which industries do you work with?', 'Any business where software can remove manual work or open a new way to sell, such as retail, food, education, services, B2B companies and startups.'],
        ['Do you build for both iPhone and Android?', 'Yes. We build apps for iOS and Android, whether they are for your customers or for your own team.'],
        ['Can you build a system around how we already work?', 'Yes. We start with your workflow, your users and the problem, then design the product around them.'],
        ['What can AI do for my business?', 'It can read documents, fill in records, sort requests, summarise reports and automate follow-ups. We can also add AI features inside your software.'],
      ],
      'Working with us': [
        ['How do we start?', 'Send us the form or an email. We talk through what you need, then share a plan, a timeline and a quote.'],
        ['How much does a project cost?', 'It depends on what it needs to do. After a short conversation, we send a clear quote that separates must-have features from optional extras.'],
        ['How long does a project take?', 'A simple website is much quicker than a custom management system. You get a timeline before any work starts, and progress demos along the way.'],
        ['Do you work with clients in other countries?', 'Yes. We work with businesses anywhere in the world.'],
        ['Can you improve what we already have?', 'Yes. We review it, explain what works and what does not, and recommend whether to improve it or rebuild.'],
      ],
      'After launch': [
        ['Do you support us after launch?', 'Yes. We help with deployment, fix issues and keep improving the system as your business grows.'],
        ['Will you train our team?', 'Yes. Training is part of the launch, so your team is comfortable using what we build.'],
        ['Can we add features later?', 'Yes. We plan products so new features can be added as your needs change.'],
        ['Do you handle marketing once the product is live?', 'Yes. Search and social ads, email, social media and content are handled by the same team.'],
        ['What if something stops working?', 'Write to team@solviqx.com with what you saw, and we will look into it and fix it.'],
      ],
    };
    const tabs = $('#tabs'), panels = $('#panels');
    tabs.innerHTML = Object.keys(FAQ).map((t, i) => `<button type="button" role="tab" aria-selected="${!i}" data-i="${i}">${t}</button>`).join('');
    panels.innerHTML = Object.values(FAQ).map((list, i) => `<div class="panel ${i ? '' : 'on'}" role="tabpanel">${list.map(([q, a], j) => `<div class="faq"><button type="button" aria-expanded="false">${q}<i></i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('')}</div>`).join('');
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('button', tabs).forEach((x) => x.setAttribute('aria-selected', x === b)); $$('.panel', panels).forEach((p, i) => p.classList.toggle('on', i === +b.dataset.i)); });
    panels.addEventListener('click', (e) => { const b = e.target.closest('.faq button'); if (!b) return; const f = b.parentElement, open = !f.classList.contains('open'); $$('.faq', f.parentElement).forEach((x) => { const on = open && x === f; x.classList.toggle('open', on); $('button', x).setAttribute('aria-expanded', on); }); });

    /* ---------- project form: opens the visitor's email app with everything filled in ---------- */
    const need = $('#need'), count = $('#count'), send = $('.send .btn');
    // EDIT: the choices in the contact form
    need.innerHTML = [['Mobile app', 'phone'], ['Desktop app', 'laptop'], ['Website', 'globe'], ['Web app / SaaS', 'layers'], ['AI solution', 'spark'], ['Branding', 'pen'], ['Marketing', 'horn']]
      .map(([t, k]) => `<button type="button" class="chip" aria-pressed="false"><i></i><span>${t}</span></button>`).join('');
    need.addEventListener('click', (e) => {
      const c = e.target.closest('.chip'); if (!c) return;
      const on = c.getAttribute('aria-pressed') !== 'true', r = c.getBoundingClientRect();
      // colour spreads from where the finger or pointer landed (keyboard: from the middle)
      c.style.setProperty('--rx', (e.clientX ? e.clientX - r.left : r.width / 2) + 'px'); c.style.setProperty('--ry', (e.clientY ? e.clientY - r.top : r.height / 2) + 'px');
      c.setAttribute('aria-pressed', on); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
      const n = $$('[aria-pressed="true"]', need).length, show = () => { count.textContent = n || ''; count.classList.toggle('on', n > 0); };
      if (!on || calm) return show();
      // the chosen service's name flies down into the send button
      const from = $('span', c).getBoundingClientRect(), to = send.getBoundingClientRect(), f = document.createElement('span');
      f.className = 'flyer'; f.textContent = c.textContent.trim(); f.setAttribute('aria-hidden', 'true');
      f.style.left = from.left + 'px'; f.style.top = from.top + 'px'; document.body.appendChild(f);
      const dx = to.left + to.width / 2 - from.left - from.width / 2, dy = to.top + to.height / 2 - from.top - from.height / 2;
      f.animate([{ transform: 'none' }, { transform: `translate(${dx * .45}px,${dy * .25 - 46}px) scale(1.12) rotate(5deg)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(.45)`, opacity: .2 }], { duration: 750, easing: 'cubic-bezier(.5,0,.4,1)' })
        .finished.then(() => { f.remove(); show(); send.animate([{ scale: 1 }, { scale: 1.045 }, { scale: 1 }], { duration: 320 }); });
    });

    $('#form').addEventListener('submit', (e) => {
      e.preventDefault(); const f = e.target, picked = $$('[aria-pressed="true"]', need).map((c) => c.textContent.trim()).join(', ');
      const body = `Name: ${f.elements.name.value}\nEmail: ${f.elements.email.value}\nPhone: ${f.elements.phone.value || 'Not given'}\nNeeds: ${picked || 'Not specified'}\n\n${f.elements.message.value}`;
      // EDIT: where project enquiries are sent
      const a = document.createElement('a'); a.href = `mailto:team@solviqx.com?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent(body)}`; document.body.appendChild(a); a.click(); a.remove();
    });

    /* ---------- founder quote: [bracketed] phrases are highlighted; words darken with the scroll ---------- */
    const quote = $('#quote'); let hl = false;
    quote.innerHTML = quote.textContent.trim().split(/\s+/).map((w) => { if (w.startsWith('[')) hl = true; const cls = hl ? 'w hl' : 'w'; if (w.includes(']')) hl = false; return `<span class="${cls}">${w.replace(/[\[\]]/g, '')}</span>`; }).join(' ');
    const words = $$('.w', quote);

    const statement = $('#statement'); let bright = false;
    statement.innerHTML = statement.textContent.trim().split(/\s+/).map((w, i) => { if (w.startsWith('[')) bright = true; const c = bright ? 'hl' : ''; if (w.includes(']')) bright = false; return `<span class="${c}" style="--i:${i}">${w.replace(/[\[\]]/g, '')}</span>`; }).join(' ');

    const topics = glide(tabs, () => $('#tabs [aria-selected="true"]'));
    document.fonts.ready.then(topics.again); onResize.push(topics.again); topics.rest();

    // approach steps, founder note and capability cards respond to scrolling
    const tiles = $$('.svc'), steps = $('#steps'), lis = $$('li', steps);
    // capability cards: sized to the screen and stacked on each other while scrolling
    const stackCards = () => {
      tiles.forEach((t) => { t.style.marginTop = t.style.marginBottom = ''; });
      const side = innerHeight <= 500 && innerWidth > innerHeight, narrow = innerWidth <= 900 && !side, first = narrow || side ? 78 : 100, step = side ? 6 : narrow ? (innerHeight > 760 && innerWidth > 480 ? 15 : 11) : innerHeight < 720 ? 13 : 19;
      const space = innerHeight - first - step * (tiles.length - 1) - 10;
      tiles.forEach((t) => { t.style.minHeight = ''; });
      tiles.forEach((t) => {
        const art = $('.fit', t), cs = getComputedStyle(t); let other = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) * 2;
        if (narrow) other += t.firstElementChild.offsetHeight + parseFloat(cs.rowGap);
        size(art, Math.max(side ? 90 : innerHeight < 760 ? 100 : 150, space - other));
      });
      const tallest = Math.max(...tiles.map((t) => t.offsetHeight)), gap = Math.min(step, Math.floor((innerHeight - first - 10 - tallest) / (tiles.length - 1)));
      // only on a screen too small even for narrow edges do the cards share one position, so nothing is cut off
      const stacked = gap >= 6, height = stacked ? Math.max(tallest, Math.min(space, 540)) : tallest;
      tiles.forEach((t, i) => { t.style.minHeight = height + 'px'; t.style.top = (stacked ? first + i * gap : Math.min(first, innerHeight - height - 10)) + 'px'; });
      const lowest = parseFloat(tiles[tiles.length - 1].style.top), hold = Math.round(innerHeight * .14);
      tiles.forEach((t, i) => {
        const extra = lowest - parseFloat(t.style.top) + hold;
        t.style.marginBottom = extra + 'px'; if (tiles[i + 1]) tiles[i + 1].style.marginTop = -extra + 'px';
      });
    };
    onLayout.push(stackCards);
    onScroll.push((h) => {
      const q = quote.getBoundingClientRect(), p = clamp((h * .86 - q.top) / (q.height * .6 + h * .2));
      words.forEach((w, i) => w.classList.toggle('lit', i < p * words.length));
      const s = steps.getBoundingClientRect(), sp = clamp((h * .85 - s.top) / Math.max(s.height * .85, h * .35));
      lis.forEach((li, i) => li.classList.toggle('on', sp > i / 4 + .06));
    });
    // on a computer, the service pictures lean gently toward the pointer
    if (!calm && matchMedia('(hover: hover)').matches) $$('.svc').map((el) => [el, $('.fit', el), 5]).forEach(([zone, el, deg]) => {
      zone.addEventListener('pointermove', (e) => { const r = zone.getBoundingClientRect(); el.style.setProperty('--tx', ((.5 - (e.clientY - r.top) / r.height) * deg).toFixed(2) + 'deg'); el.style.setProperty('--ty', (((e.clientX - r.left) / r.width - .5) * deg).toFixed(2) + 'deg'); });
      zone.addEventListener('pointerleave', () => { el.style.removeProperty('--tx'); el.style.removeProperty('--ty'); });
    });
    // cards stick to the screen, so the place to scroll to is worked out from the stack
    const goCraft = (i, behavior = 'smooth') => {
      const stack = $('.stack'), gap = parseFloat(getComputedStyle(stack).rowGap);
      scrollTo({ top: stack.getBoundingClientRect().top + scrollY + tiles.slice(0, i).reduce((sum, t) => sum + t.offsetHeight + gap, 0) - parseFloat(tiles[i].style.top), behavior });
    };
    $$('a[href^="#service-"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); goCraft(+a.hash.slice(9)); }));
    const OLD = { '#faq': '#faqs', '#process': '#workflow', '#software': '#services', '#work': '#services' };
    const forward = () => { const to = OLD[location.hash]; if (to) { history.replaceState(null, '', to); document.querySelector(to).scrollIntoView(); } };
    addEventListener('hashchange', forward); forward();
    // arriving from another page with #section in the address: land on it once everything has its size
    if (location.hash) document.fonts.ready.then(() => requestAnimationFrame(() => {
      const card = location.hash.match(/^#service-([0-6])$/);
      if (card) goCraft(+card[1], 'instant'); else document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }));

  }

  /* ================= privacy policy: the contents list follows the reading ================= */
  if ($('.p-doc')) {
    const marks = $$('.p-toc a'), blocks = $$('.p-doc section');
    onScroll.push(() => {
      let now = blocks[0]; blocks.forEach((b) => { if (b.getBoundingClientRect().top < 150) now = b; });
      // the last topics can never reach the top of the screen: once the document ends, mark the last one
      if ($('.p-doc').getBoundingClientRect().bottom < innerHeight - 40) now = blocks[blocks.length - 1];
      marks.forEach((a) => a.classList.toggle('on', a.hash === '#' + now.id));
      const at = marks.find((a) => a.classList.contains('on')), box = $('.p-toc');
      if (at.offsetTop < box.scrollTop || at.offsetTop + at.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = at.offsetTop - box.clientHeight / 2;
    });
  }

  /* ================= every page ================= */
  // sizes things to the screen; the footer is revealed from behind the page when it fits
  const layout = () => {
    onLayout.forEach((f) => f());
    const room = footer.offsetHeight < innerHeight - 40;
    footer.classList.toggle('static', !room); main.style.marginBottom = room ? footer.offsetHeight + 'px' : '0';
  };
  let lastY = scrollY, settle;
  // top bar: appears as glass once scrolled, white over dark parts, marks the current page
  const scroll = () => {
    const h = innerHeight;
    header.classList.toggle('up', scrollY > 40);
    const speed = Math.min(Math.abs(scrollY - lastY) / 70, 1);
    if (speed > .2) { header.classList.remove('open'); $('.burger').setAttribute('aria-expanded', 'false'); }
    if (!calm && speed) {
      header.style.setProperty('--sy', (1 + speed * .14).toFixed(3)); header.style.setProperty('--sx', (1 + speed * .01).toFixed(3));
      clearTimeout(settle); settle = setTimeout(() => { header.style.removeProperty('--sy'); header.style.removeProperty('--sx'); }, 110);
    }
    lastY = scrollY;
    // white lettering only when both the logo and the middle of the bar sit over something dark
    const dark = [header.getBoundingClientRect().left + 80, innerWidth / 2].every((x) => { const el = document.elementsFromPoint(x, 54).find((e) => !header.contains(e)), tone = el && el.closest('[data-dark],[data-light]'); return !!(tone && tone.hasAttribute('data-dark')); });
    header.classList.toggle('on-dark', dark);
    onScroll.forEach((f) => f(h));
    let on = ''; ['about', 'workflow', 'services', 'founder', 'faqs', 'contact'].forEach((id) => { if (document.getElementById(id)?.getBoundingClientRect().top < h * .45) on = id; });
    links.forEach((a) => a.classList.toggle('on', a.hash === '#' + on));
    if (chosen) release(200); else if (!navBox.matches(':hover')) menu.rest();
  };
  addEventListener('scroll', scroll, { passive: true });
  addEventListener('resize', () => { fitMega(); layout(); scroll(); menu.again(); onResize.forEach((f) => f()); if (refracts) glassMap(); });
  new ResizeObserver(layout).observe(footer);
  document.fonts.ready.then(() => { fitMega(); layout(); scroll(); menu.again(); });
  layout(); scroll(); if (refracts) glassMap();

  // phone menu button
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', header.classList.toggle('open')));
  links.forEach((a) => a.addEventListener('click', () => { header.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
  // large footer name follows the mouse; copyright year
  const giant = $('.giant');
  giant.addEventListener('pointermove', (e) => { const r = giant.getBoundingClientRect(); giant.style.setProperty('--x', e.clientX - r.left + 'px'); giant.style.setProperty('--y', e.clientY - r.top + 'px'); });
  $('#year').textContent = new Date().getFullYear();
  // keep the address clean: scroll to the section, then drop the #name
  const clean = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); };
  addEventListener('hashchange', clean);
  document.fonts.ready.then(() => requestAnimationFrame(clean));
})();
