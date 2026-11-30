  /* sample-pictures-boards.js
     Which drawing each capability card shows (ART), and scaling it to the space available. */
    /* boards */
    // EDIT: the sample picture on each capability card, matched by data-art="..." in src/pages/home/05-capabilities/capabilities.html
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
      ai: () => `<div class="ai"><svg viewBox="0 0 640 560"><path d="M154 88C154 124 320 110 320 146"/><path d="M486 88C486 124 320 110 320 146"/><path d="M320 408C320 444 100 422 100 458"/><path d="M320 408V458"/><path d="M320 408C320 444 540 422 540 458"/></svg>
        ${[[0, 'doc', 'Invoice arrives', 'PDF or photo'], [332, 'send', 'Customer order', 'Form or email']].map(([x, i, t, s]) => `<div class="from" style="left:${x}px"><i>${icon(I[i])}</i><div><b>${t}</b><small>${s}</small></div></div>`).join('')}
        <div class="reader"><div class="who"><div class="core">AI</div><div><b>Reads the invoice</b><small>Checks it, then files it</small></div></div>
        ${[['Supplier', 'Green Pots Co.'], ['Amount', 'Rs 21,500'], ['Due date', '30 November']].map(([a, b], n) => `<div class="field" style="--d:${.4 + n * .7}s"><span>${a}</span><strong>${b}</strong><i class="tick"></i></div>`).join('')}</div>
        ${['Ledger updated', 'Stock adjusted', 'Report sent'].map((t, n) => `<div class="to" style="left:${n * 220}px;--d:${2.6 + n * .5}s"><i class="tick"></i><b>${t}</b></div>`).join('')}</div>`,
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
