  /* menu-highlight.js
     Which top bar name shows in green. */
  // marks one link as chosen (class "sel" draws its green underline); the mark follows the mouse and keyboard
  const highlight = (box, current) => {
    let shown = null;
    const go = (el) => {
      if (shown && shown !== el) shown.classList.remove('sel');
      shown = el; el?.classList.add('sel');
    };
    const rest = () => go(current());
    box.addEventListener('pointerover', (e) => { const el = e.target.closest('a, button'); if (el && e.pointerType === 'mouse') go(el); });
    box.addEventListener('pointerleave', rest);
    box.addEventListener('focusin', (e) => { try { if (e.target.matches(':focus-visible')) go(e.target); } catch (err) { go(e.target); } });
    box.addEventListener('focusout', rest);
    box.addEventListener('click', (e) => { const el = e.target.closest('a, button'); if (el) go(el); });
    return { rest, again: () => { if (shown) shown.classList.remove('sel'); shown = null; rest(); } };
  };
  // after a menu click the highlight stays on the chosen page while the screen scrolls there
  let chosen = null, unlock;
  const menu = highlight(navBox, () => chosen || $('header nav a.on'));
  const release = (ms) => { clearTimeout(unlock); unlock = setTimeout(() => { chosen = null; if (!navBox.matches(':hover')) menu.rest(); }, ms); };
  navBox.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { chosen = a; release(900); } });
