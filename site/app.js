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

  // Bouton « Contact » : l'adresse n'est pas dans la page. contact.json (écrit au démarrage du
  // serveur depuis CONTACT_EMAIL) la donne à l'envers en base64 ; on ne la remet en clair qu'au clic.
  var contact = document.getElementById('contact');
  if (contact && window.fetch) {
    fetch('contact.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.m) return;
        contact.hidden = false;
        contact.addEventListener('click', function (ev) {
          ev.preventDefault();
          var mail = atob(d.m).split('').reverse().join('');
          location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Contact depuis tomarea.fr');
        });
      })
      .catch(function () {});
  }
})();
