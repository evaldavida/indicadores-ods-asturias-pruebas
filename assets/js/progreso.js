// Pestaña de progreso: abre el detalle del objetivo, la meta o el indicador al
// que lleva un enlace (#ods-3, #meta-3-4) y muestra la lista de cada tramo.
(function () {
  function abrir(ancla) {
    var destino = /^#(ods|meta|indicador)-[\w-]+$/.test(ancla) && document.getElementById(ancla.slice(1));
    for (var e = destino; e; e = e.parentElement) {
      if (e.tagName === 'DETAILS') { e.open = true; }
    }
    return destino;
  }
  function abrirDireccion() {
    var destino = abrir(location.hash);
    if (destino) { destino.scrollIntoView(); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.pg-marca, .pg-lista a'), function (a) {
    a.addEventListener('click', function () { abrir(a.getAttribute('href')); });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.pg-grande'), function (barra) {
    var tramos = barra.querySelectorAll('button');
    Array.prototype.forEach.call(tramos, function (pulsado) {
      pulsado.addEventListener('click', function () {
        var mostrar = pulsado.getAttribute('aria-expanded') !== 'true';
        Array.prototype.forEach.call(tramos, function (t) {
          var visible = t === pulsado && mostrar;
          t.setAttribute('aria-expanded', visible);
          document.getElementById(t.getAttribute('aria-controls')).hidden = !visible;
        });
      });
    });
  });

  window.addEventListener('hashchange', abrirDireccion);
  abrirDireccion();
})();
