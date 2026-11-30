    /* founder.js
       The founder's note darkens word by word while it is scrolled through. */
    const quote = $('#quote'), words = perWord(quote, 'w ');
    onScroll.push((h) => {
      const q = quote.getBoundingClientRect(), p = clamp((h * .7 - q.top) / (q.height + h * .2)); // starts once the note is well up the screen, ends when its last line reaches the middle
      // as the note leaves by the top, its words fade again from the first one
      const stay = clamp((q.bottom - h * .12) / (h * .2));
      words.forEach((w, i) => w.classList.toggle('lit', i < p * words.length && i >= (1 - stay) * words.length));
    });
