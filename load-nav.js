document.addEventListener('DOMContentLoaded', function () {
  var placeholder = document.getElementById('shared-nav');
  if (!placeholder) return;

  fetch('nav.html')
    .then(function (res) {
      if (!res.ok) throw new Error('Could not load nav component');
      return res.text();
    })
    .then(function (html) {
      placeholder.innerHTML = html;
    })
    .catch(function (err) {
      console.error(err);
      placeholder.innerHTML = '<nav><p>Navigation failed to load.</p></nav>';
    });
});