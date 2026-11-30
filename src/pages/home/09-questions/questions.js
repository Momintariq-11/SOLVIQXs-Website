  /* questions.js
     Question topics (the sliding black box) and opening an answer. */
    /* ---------- FAQs by topic ---------- */
    const tabs = $('#tabs'), panels = $('#panels');
    // the black box is a second, white-on-black copy of the topic names, shown only over the chosen one:
    // as it slides, every word stays readable, inside the box and outside it
    const ink = document.createElement('div'); ink.className = 'ink'; ink.setAttribute('aria-hidden', 'true');
    ink.innerHTML = $$('button', tabs).map((b) => `<span>${b.textContent}</span>`).join(''); tabs.appendChild(ink);
    const mark = () => { const b = $('[aria-selected="true"]', tabs); ink.style.clipPath = `inset(${b.offsetTop}px ${tabs.clientWidth - b.offsetLeft - b.offsetWidth}px ${tabs.clientHeight - b.offsetTop - b.offsetHeight}px ${b.offsetLeft}px round 14px)`; };
    mark(); onLayout.push(mark);
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('button', tabs).forEach((x) => x.setAttribute('aria-selected', x === b)); $$('.panel', panels).forEach((p, i) => p.classList.toggle('on', i === +b.dataset.i)); ink.classList.add('glides'); mark(); });
    panels.addEventListener('click', (e) => { const b = e.target.closest('.faq button'); if (!b) return; const f = b.parentElement, open = !f.classList.contains('open'); $$('.faq', f.parentElement).forEach((x) => { const on = open && x === f; x.classList.toggle('open', on); $('button', x).setAttribute('aria-expanded', on); }); });
