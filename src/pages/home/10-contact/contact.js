  /* contact.js
     The project form: sent in the background and emailed to us through Web3Forms. */
    /* ---------- project form: sent in the background and emailed to us ---------- */
    const send = $('.send .btn');
    // EDIT: free key from web3forms.com. Messages are emailed to the address the key was created with
    const FORM_KEY = '13fa3b0f-1d36-4cce-a437-7165917fd231';
    $('#form').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = e.target, note = $('.note', f);
      const data = { ...Object.fromEntries(new FormData(f)), subject: 'Project inquiry', access_key: FORM_KEY };
      send.disabled = true; note.textContent = 'Sending…';
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
      try {
        const res = await fetch('https://api.web3forms.com/submit', { signal: stop.signal, method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!(await res.json()).success) throw new Error('not accepted');
        f.reset();
        note.textContent = 'Sent. We will reply to you by email.';
      } catch (err) {
        // what was typed stays in the form
        note.innerHTML = 'Not sent. Please try again, or email <a href="mailto:team@solviqx.com"><b>team@solviqx.com</b></a>';
      }
      clearTimeout(timer); send.disabled = false;
    });
