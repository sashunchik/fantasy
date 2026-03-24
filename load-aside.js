document.addEventListener('DOMContentLoaded', function () {
  var placeholder = document.getElementById('shared-aside');
  if (!placeholder) return;

  fetch('aside.html')
    .then(function (res) {
      if (!res.ok) throw new Error('Could not load aside component');
      return res.text();
    })
    .then(function (html) {
      placeholder.innerHTML = html;
    })
    .catch(function (err) {
      console.error(err);
      placeholder.innerHTML = '<aside><p>Failed to load sidebar component.</p></aside>';
    });
});