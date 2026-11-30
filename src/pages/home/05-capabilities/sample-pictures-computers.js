  /* sample-pictures-computers.js
     Drawings of the Mac and Windows laptops and their software screens. */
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
