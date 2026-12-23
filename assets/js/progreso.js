// Pestaña de progreso: coloca los iconos en una fila por encima y otra por debajo
// de la escala, unidos con líneas a su puntuación, y abre el objetivo que se pulsa.
(function () {
  var zona = document.getElementById('pg-escala');
  if (!zona) { return; }
  var barra = zona.querySelector('.pg-escala');
  var marcas = Array.prototype.slice.call(zona.querySelectorAll('.pg-marca'));
  var SVG = 'http://www.w3.org/2000/svg';
  var lineas = document.createElementNS(SVG, 'svg');
  lineas.setAttribute('class', 'pg-lineas');
  lineas.setAttribute('aria-hidden', 'true');
  zona.insertBefore(lineas, barra.nextSibling);

  function puntuacion(m) { return parseFloat(m.getAttribute('data-puntuacion')); }
  marcas.sort(function (a, b) { return puntuacion(a) - puntuacion(b); });

  // Centros lo más cerca posible de su sitio, en orden y separados al menos "paso".
  function repartir(deseados, paso, min, max) {
    var grupos = [];
    deseados.forEach(function (x, i) {
      grupos.push({ suma: x - i * paso, n: 1 });
      while (grupos.length > 1) {
        var b = grupos[grupos.length - 1], a = grupos[grupos.length - 2];
        if (a.suma / a.n <= b.suma / b.n) { break; }
        a.suma += b.suma; a.n += b.n; grupos.pop();
      }
    });
    var centros = [], tope = max - (deseados.length - 1) * paso;
    grupos.forEach(function (g) {
      var base = Math.min(Math.max(g.suma / g.n, min), tope);
      for (var k = 0; k < g.n; k++) { centros.push(base + centros.length * paso); }
    });
    return centros;
  }

  function dibujar(tipo, atributos) {
    var e = document.createElementNS(SVG, tipo);
    Object.keys(atributos).forEach(function (k) { e.setAttribute(k, atributos[k]); });
    lineas.appendChild(e);
  }

  function colocar() {
    var ancho = zona.clientWidth, porFila = Math.ceil(marcas.length / 2);
    var hueco = ancho < 600 ? 4 : 8;
    var lado = Math.min(104, Math.floor((ancho + hueco) / porFila) - hueco);
    var soloNumero = lado < 70;
    if (soloNumero) { lado = Math.min(lado, 40); }
    var margen = soloNumero ? 12 : 40, alto = barra.offsetHeight, caida = soloNumero ? 32 : 44;
    var arriba = lado + caida, abajo = arriba + alto;
    zona.classList.toggle('pg-solo-numero', soloNumero);
    zona.style.setProperty('--margen', margen + 'px');
    zona.style.height = (abajo + caida + lado) + 'px';
    barra.style.top = arriba + 'px';
    while (lineas.firstChild) { lineas.removeChild(lineas.firstChild); }

    [0, 1].forEach(function (fila) {
      var suyas = marcas.filter(function (m, i) { return i % 2 === fila; });
      var x = suyas.map(function (m) { return margen + (puntuacion(m) + 5) / 10 * (ancho - 2 * margen); });
      var centros = repartir(x, lado + hueco, lado / 2, ancho - lado / 2);
      suyas.forEach(function (m, i) {
        m.style.width = m.style.height = lado + 'px';
        m.style.left = Math.round(centros[i] - lado / 2) + 'px';
        m.style.top = (fila === 0 ? 0 : abajo + caida) + 'px';
        var borde = fila === 0 ? arriba : abajo, centro = arriba + alto / 2;
        var codo = fila === 0 ? borde - 6 : borde + 6, icono = fila === 0 ? lado : abajo + caida;
        dibujar('path', { d: 'M' + x[i] + ' ' + centro + 'V' + codo + 'L' + centros[i] + ' ' + icono });
        dibujar('circle', { cx: x[i], cy: centro, r: 3 });
      });
    });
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
