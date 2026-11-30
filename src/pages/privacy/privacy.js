  /* privacy.js
     Privacy page: the contents list follows what is being read. */
    const marks = $$('.p-toc a'), blocks = $$('.p-doc section');
    onScroll.push(() => {
      let now = blocks[0]; blocks.forEach((b) => { if (b.getBoundingClientRect().top < 150) now = b; });
      // the last topics can never reach the top of the screen: once the document ends, mark the last one
      if ($('.p-doc').getBoundingClientRect().bottom < innerHeight - 40) now = blocks[blocks.length - 1];
      marks.forEach((a) => a.classList.toggle('on', a.hash === '#' + now.id));
      const at = marks.find((a) => a.classList.contains('on')), box = $('.p-toc');
      if (at.offsetTop < box.scrollTop || at.offsetTop + at.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = at.offsetTop - box.clientHeight / 2;
    });
