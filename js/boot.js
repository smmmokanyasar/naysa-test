/* Sayfa çizilmeden önce çalışır: kaydırma animasyonlarını etkinleştirir.
   main.js 3 sn içinde yüklenmezse içerik gizli kalmasın diye animasyonu kapatır. */
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  setTimeout(function () { if (!window.__naysaReady) d.classList.remove("js"); }, 3000);
})();
