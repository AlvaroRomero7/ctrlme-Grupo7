/* ==========================================================================
   Ctrl+Me · JavaScript común (base compartida v2.0)
   Archivo compartido: coordinar con el grupo antes de modificarlo.
   - Ajusta la navegación inferior en móvil para que no oculte contenido
     y para que no se recorten sus etiquetas.
   - Expone utilidades reutilizables en window.CtrlMe.
   ========================================================================== */
(function () {
  'use strict';

  var raiz = document.documentElement;
  raiz.classList.add('js');

  var mediaPC = window.matchMedia('(min-width: 60em)');

  /* Comprueba si alguna etiqueta de la barra inferior no cabe. */
  function etiquetasRecortadas(nav) {
    var etiquetas = nav.querySelectorAll('.nav-principal__texto');
    for (var i = 0; i < etiquetas.length; i++) {
      var enlace = etiquetas[i].closest('.nav-principal__enlace');
      if (etiquetas[i].scrollWidth > enlace.clientWidth) {
        return true;
      }
    }
    return false;
  }

  function ajustarNavegacion() {
    var nav = document.querySelector('.nav-principal');
    if (!nav) {
      return;
    }

    if (mediaPC.matches) {
      raiz.classList.remove('nav-apilada');
      return;
    }

    // Se prueba primero la barra inferior; si no cabe, se apila.
    raiz.classList.remove('nav-apilada');
    if (etiquetasRecortadas(nav)) {
      raiz.classList.add('nav-apilada');
      return;
    }

    // Reserva el alto real de la barra para no tapar contenido ni foco.
    raiz.style.setProperty('--alto-nav-inferior', nav.offsetHeight + 'px');
  }

  var pendiente = null;
  function programarAjuste() {
    if (pendiente) {
      window.cancelAnimationFrame(pendiente);
    }
    pendiente = window.requestAnimationFrame(function () {
      pendiente = null;
      ajustarNavegacion();
    });
  }

  ajustarNavegacion();
  window.addEventListener('resize', programarAjuste);
  window.addEventListener('load', programarAjuste);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(programarAjuste);
  }
  if (mediaPC.addEventListener) {
    mediaPC.addEventListener('change', programarAjuste);
  }

  /* ---------- Utilidades compartidas ---------- */

  /**
   * Normaliza un texto para comparar sin tener en cuenta
   * mayúsculas ni tildes: «Contraseña» → «contrasena».
   */
  function normalizarTexto(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim();
  }

  /**
   * Escribe un mensaje en una región role="status".
   * Se vacía antes para que se anuncie aunque el texto se repita.
   */
  function anunciar(region, mensaje) {
    if (!region) {
      return;
    }
    region.textContent = '';
    window.setTimeout(function () {
      region.textContent = mensaje;
    }, 50);
  }

  window.CtrlMe = {
    normalizarTexto: normalizarTexto,
    anunciar: anunciar,
    ajustarNavegacion: ajustarNavegacion
  };
})();
