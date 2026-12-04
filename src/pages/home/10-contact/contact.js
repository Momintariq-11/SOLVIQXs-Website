  /* contact.js
     The project form: sent in the background and emailed to us through Web3Forms. */
    /* ---------- project form: sent in the background and emailed to us ---------- */
    const send = $('.send .btn');
    // EDIT: free key from web3forms.com. Messages are emailed to the address the key was created with
    const FORM_KEY = '13fa3b0f-1d36-4cce-a437-7165917fd231';
    $('#form').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = e.target, note = $('.note', f);
      const data = { ...Object.fromEntries(new FormData(f)), subject: 'Project inquiry', access_key: FORM_KEY };
      send.disabled = true; note.className = 'note'; note.textContent = 'Sending…';
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
      let reply, status;  // reply stays empty when there is no connection, it drops, it is blocked, or nothing comes back in time
      try {
        const res = await fetch('https://api.web3forms.com/submit', { signal: stop.signal, method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        status = res.status;
        reply = await res.json().catch((err) => { if (err instanceof SyntaxError) return {}; throw err; });
      } catch (err) { /* handled below */ }
      // unless it was sent, what was typed stays in the form
      if (!reply?.success && !navigator.onLine) {
        note.className = 'note retry';
        note.innerHTML = '<b>Let’s try that <em>again.</em></b> Your connection seems unsteady. Please try again in a moment.';
      } else if (!reply?.success) {
        // online, yet not confirmed: offer email with everything filled in, and a code that tells us why
        // F1 no readable reply (blocked or cut off), F2 no reply in 20 seconds, F3 refused by the sending service (with its number)
        const code = reply ? `F3-${status}` : stop.signal.aborted ? 'F2' : 'F1';
        const letter = [Array.from(data.message || '').slice(0, 1500).join(''), '', `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone}`].join('\n');
        note.className = 'note retry';
        note.innerHTML = '<b>We couldn’t send it <em>from here.</em></b> <a class="btn em">Email us instead <span aria-hidden="true">→</span></a><small></small>';
        $('a', note).href = `mailto:hello@solviqx.com?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent(letter)}`;
        $('small', note).textContent = `Your message is already filled in. Code ${code}`;
      } else {
        const sent = $('.sent', f), name = data.name.trim();
        // the typed name is placed as plain text, never as page code
        $('.who', sent).textContent = `Thank you${name ? `, ${name}` : ''}.`;
        f.classList.add('done'); sent.hidden = false;
        if (!calm) flyToTick(f, sent);
        setTimeout(() => f.reset(), 1600);  // emptied once the fields are out of sight
        sent.focus({ preventScroll: true }); sent.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
      }
      clearTimeout(timer); send.disabled = false;
    });

  // the card lifts into place once; it never leaves again, so nothing moves while someone is typing
  const talk = $('.talk');
  if (talk) new IntersectionObserver(([e], io) => { if (e.isIntersecting) { talk.classList.add('up'); io.disconnect(); } }, { threshold: .05 }).observe(talk);
