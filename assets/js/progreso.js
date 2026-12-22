// Pestaña de progreso: reparte los iconos por encima y por debajo de la escala
// para que no se tapen, y abre el detalle del objetivo que se pulsa.
(function () {
  var escala = document.getElementById('pg-escala');
  if (!escala) { return; }
  var marcas = Array.prototype.slice.call(escala.querySelectorAll('.pg-marca'));
  marcas.sort(function (a, b) { return parseFloat(a.style.left) - parseFloat(b.style.left); });

  function colocar() {
    var ancho = escala.offsetWidth, alto = escala.offsetHeight, hueco = 8;
    var lado = window.innerWidth < 768 ? 44 : 64;
    var filas = { arriba: [], abajo: [] };
    marcas.forEach(function (m) {
      var x = parseFloat(m.style.left) / 100 * ancho;
      function libre(lista) {
        var n = 0;
        while (n < lista.length && lista[n] > x - lado / 2) { n++; }
        return n;
      }
      var a = libre(filas.arriba), b = libre(filas.abajo), arriba = a <= b, n = arriba ? a : b;
      filas[arriba ? 'arriba' : 'abajo'][n] = x + lado / 2 + 4;
      var separacion = hueco + n * (lado + hueco);
      m.style.setProperty('--lado', lado + 'px');
      m.style.setProperty('--icono', (arriba ? -separacion - lado : alto + separacion) + 'px');
      m.style.setProperty('--desde', (arriba ? -separacion : 0) + 'px');
      m.style.setProperty('--largo', (alto + separacion) + 'px');
    });
    escala.style.marginTop = (hueco + filas.arriba.length * (lado + hueco)) + 'px';
    escala.style.marginBottom = (hueco + filas.abajo.length * (lado + hueco)) + 'px';
  }

  function abrir() {
    var destino = /^#ods-\d+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (destino) { destino.open = true; destino.scrollIntoView(); }
  }

  marcas.forEach(function (m) {
    m.addEventListener('click', function () {
      document.getElementById(m.getAttribute('href').slice(1)).open = true;
    });
  });
  window.addEventListener('resize', colocar);
  window.addEventListener('hashchange', abrir);
  colocar();
  abrir();
})();
