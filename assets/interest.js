// "Get involved" form: saves to the MedShed Kit database through a public function that can only add to the list.
// The key below is Supabase's publishable key, made to be public. Only CMF staff can read the list.
(function () {
  var form = document.getElementById('interest-form');
  if (!form) return;
  var URL = 'https://qyphhbdngfktnesouzpc.supabase.co/rest/v1/rpc/express_interest';
  var KEY = 'sb_publishable__akkzS89nVwf0s71UxjllA_5InXIT4v';
  var problem = form.querySelector('.problem');
  var button = form.querySelector('button[type="submit"]');
  function show(msg) { problem.textContent = msg; problem.hidden = !msg; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    show('');
    if (form.website.value) return;
    var name = form.name.value.trim(), email = form.email.value.trim();
    if (name.length < 2) return show('Please type your name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return show('Please check your email address.');
    var interests = Array.prototype.map.call(form.querySelectorAll('[name="interests"]:checked'), function (c) { return c.value; });
    button.disabled = true;
    fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({
        p_name: name, p_email: email, p_phone: form.phone.value, p_zip: form.zip.value, p_background: form.background.value,
        p_interests: interests, p_note: form.note.value, p_source: 'website'
      })
    }).then(function (r) {
      if (r.ok) { form.reset(); form.querySelector('.thanks').style.display = 'block'; return; }
      return r.json().then(function (j) { show(j && j.code === 'P0001' ? j.message : 'Something went wrong. Please try again.'); });
    }).catch(function () {
      show('We could not reach our server. Check your connection and try again.');
    }).then(function () { button.disabled = false; });
  });
})();
