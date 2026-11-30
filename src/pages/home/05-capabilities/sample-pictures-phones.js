  /* sample-pictures-phones.js
     Drawings for the capability cards: icons, plants, phone app screens and device frames.
     Part of the home page block (see tools/build.py). */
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
