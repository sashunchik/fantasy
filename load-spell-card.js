document.addEventListener('DOMContentLoaded', function () {
  var placeholders = document.querySelectorAll('.spell-card-placeholder');
  placeholders.forEach(function (placeholder) {
    fetch('spell-card.html')
      .then(function (res) {
        if (!res.ok) throw new Error('Could not load spell card component');
        return res.text();
      })
      .then(function (html) {
        placeholder.innerHTML = html;
      })
      .catch(function (err) {
        console.error(err);
        placeholder.innerHTML = '<div class="spell-card"><p>Spell card failed to load.</p></div>';
      });
  });
});