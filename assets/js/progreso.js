// Pestaña de progreso: abre el detalle del objetivo que se pulsa en el gráfico
// o que viene en la dirección (#ods-3).
(function () {
  function abrir() {
    var destino = /^#ods-\d+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (destino) { destino.open = true; destino.scrollIntoView(); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.pg-marca'), function (m) {
    m.addEventListener('click', function () {
      document.getElementById(m.getAttribute('href').slice(1)).open = true;
    });
  });
  window.addEventListener('hashchange', abrir);
  abrir();
})();
