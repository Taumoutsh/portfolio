// Bouton de thème : bascule clair / sombre et retient le choix.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme');
  function current() {
    return root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('tomarea.theme', next); } catch (e) {}
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
