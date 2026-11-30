    /* founder.js
       The founder's note darkens word by word on the way down, stays dark on the way up, and replays on the next visit from above. */
    const quote = $('#quote'), words = perWord(quote, 'w ');
    let reached = 0;  // how far the note has darkened (0 to 1)
    onScroll.push((h) => {
      const q = quote.getBoundingClientRect(), p = clamp((h * .7 - q.top) / (q.height + h * .2)); // starts once the note is well up the screen, ends when its last line reaches the middle
      // dark words stay dark while scrolling back up; only once the note has dropped off the bottom of the screen does it play again
      reached = q.top > h ? 0 : Math.max(reached, p);
      words.forEach((w, i) => w.classList.toggle('lit', i < reached * words.length));
    });
