  /* big-section-words.js
     The large faded word above each section, sized to run almost edge to edge. */
  const megas = $$('.mega');
  const fitMega = () => megas.forEach((m) => {
    const t = m.firstElementChild, W = m.clientWidth; t.style.letterSpacing = '0px'; t.style.fontSize = '100px';
    const per = t.getComputedTextLength() / 100, size = Math.min(W * .95 / per, W * .19), gap = Math.max(0, Math.min((W * .95 - per * size) / t.textContent.length, size * .36));
    t.style.fontSize = size + 'px'; t.style.letterSpacing = gap + 'px'; t.setAttribute('y', size * .72);
    m.style.height = size * .67 + 'px'; m.closest('section').style.setProperty('--mh', size * .67 + 'px');
  });
  document.fonts.load('800 100px Orbitron').then(fitMega, fitMega);
