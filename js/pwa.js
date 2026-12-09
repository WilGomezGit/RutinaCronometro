// Instalación como aplicación (PWA) + botón "Instalar app".
(function () {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  var btn = document.getElementById('installApp');
  var evt = null;
  var yaInstalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone || (window.process && window.process.versions && window.process.versions.electron);
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); evt = e;
    if (btn && !yaInstalada) btn.hidden = false;
  });
  if (btn) btn.addEventListener('click', function () {
    if (!evt) return;
    evt.prompt();
    evt.userChoice.finally(function () { evt = null; btn.hidden = true; });
  });
  window.addEventListener('appinstalled', function () { if (btn) btn.hidden = true; });
})();
