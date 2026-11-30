  /* word-by-word-text.js
     Splits the founder note and the statement into words, so each can darken or move by itself. */
    /* ---------- founder quote and statement: one span per word, so each can darken or move by itself ---------- */
    // a word keeps the class of the piece it came from (class "hl" or "soft" in src/pages/home/03-what-we-do/what-we-do.html and founder.html)
    const perWord = (el, base) => { let i = 0; el.innerHTML = [...el.childNodes].map((n) => n.nodeName === 'BR' ? '<br>' : n.textContent.split(/[ \t\n]+/).filter(Boolean).map((w) => `<span class="${base}${n.className || ''}" style="--i:${i++}">${w}</span>`).join(' ')).join(' '); return $$('span', el); };
