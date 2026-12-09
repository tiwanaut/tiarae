(() => {
const {$, show} = TI;
const f = $('#resetF'), m = $('#resetMsg'), t = new URLSearchParams(location.search).get('t');
f.addEventListener('submit', async e => { e.preventDefault(); const pw = f.password.value;
  if (pw.length < 8) { m.textContent = 'Please use at least 8 characters.'; m.className = 'fine c bad'; return; }
  try { const r = await fetch('/api/reset', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({token:t, password:pw})}); const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'Something went wrong. Please try again.');
    f.innerHTML = '<p class="sub c">Your password has been changed. You can now sign in.</p><button class="btn w" type="button" data-open="account">Sign in</button>'; }
  catch (err) { m.textContent = err.message; m.className = 'fine c bad'; } });
})();
