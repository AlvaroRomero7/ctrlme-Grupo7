/* ==========================================================================
   Auditoría de contraste de Ctrl+Me (apoyo técnico, NO sustituye a WAVE)
   Uso: con el servidor local en marcha, abre http://127.0.0.1:8000/index.html,
   pega este archivo en la consola de las herramientas de desarrollo y ejecuta:
     await CtrlMeAuditoria.ejecutar()
   Recorre las páginas en un iframe con el tema claro y el oscuro y devuelve:
   - textos por debajo de 4,5:1 (3:1 si el texto es grande),
   - límites de campos y controles por debajo de 3:1 frente a su fondo,
   - indicadores de foco por debajo de 3:1 frente al fondo.
   Calcula el color de fondo sumando las capas transparentes; no evalúa texto
   sobre imágenes ni degradados (en el prototipo no hay texto sobre imágenes).
   ========================================================================== */
(function () {
  'use strict';

  function rgba(texto) {
    var m = String(texto).match(/rgba?\(([^)]+)\)/);
    if (!m) { return null; }
    var p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }

  function mezclar(arriba, abajo) {
    var a = arriba.a + abajo.a * (1 - arriba.a);
    if (a === 0) { return { r: 0, g: 0, b: 0, a: 0 }; }
    return {
      r: (arriba.r * arriba.a + abajo.r * abajo.a * (1 - arriba.a)) / a,
      g: (arriba.g * arriba.a + abajo.g * abajo.a * (1 - arriba.a)) / a,
      b: (arriba.b * arriba.a + abajo.b * abajo.a * (1 - arriba.a)) / a,
      a: a
    };
  }

  function luminancia(c) {
    return [c.r, c.g, c.b].map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }).reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }

  function ratio(a, b) {
    var x = luminancia(a), y = luminancia(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  function hex(c) {
    return '#' + [c.r, c.g, c.b].map(function (v) { return Math.round(v).toString(16).padStart(2, '0'); }).join('').toUpperCase();
  }

  /* Fondo efectivo de un elemento (incluye el suyo) */
  function fondo(el, win) {
    var capas = [];
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var c = rgba(win.getComputedStyle(n).backgroundColor);
      if (c && c.a > 0) { capas.push(c); if (c.a === 1) { break; } }
    }
    var resultado = { r: 255, g: 255, b: 255, a: 1 };
    for (var i = capas.length - 1; i >= 0; i--) { resultado = mezclar(capas[i], resultado); }
    return resultado;
  }

  function visible(el, win) {
    if (!el.getClientRects().length) { return false; }
    var cs = win.getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.opacity !== '0' && !el.closest('.solo-lector, [hidden]');
  }

  function describir(el) {
    var t = (el.textContent || el.getAttribute('aria-label') || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 50);
    return el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '') + ' «' + t + '»';
  }

  function auditarDocumento(doc) {
    var win = doc.defaultView;
    var fallos = [];
    var vistos = new Set();

    /* Textos */
    var paseo = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    var nodo;
    while ((nodo = paseo.nextNode())) {
      if (!nodo.textContent.trim()) { continue; }
      var el = nodo.parentElement;
      if (!el || vistos.has(el) || !visible(el, win) || el.closest('svg, noscript, script, style')) { continue; }
      vistos.add(el);
      var cs = win.getComputedStyle(el);
      var color = rgba(cs.color);
      var bg = fondo(el, win);
      var texto = mezclar(color, bg);
      var r = ratio(texto, bg);
      var px = parseFloat(cs.fontSize);
      var grande = px >= 24 || (px >= 18.66 && Number(cs.fontWeight) >= 700);
      var minimo = grande ? 3 : 4.5;
      if (r < minimo) {
        fallos.push({ tipo: 'texto', elemento: describir(el), color: hex(texto), fondo: hex(bg), ratio: r.toFixed(2), minimo: minimo });
      }
    }

    /* Límites de campos de formulario (1.4.11) */
    Array.prototype.forEach.call(doc.querySelectorAll('input:not([type=hidden]):not([type=radio]):not([type=checkbox]), select, textarea'), function (campo) {
      if (!visible(campo, win)) { return; }
      var cs = win.getComputedStyle(campo);
      var borde = rgba(cs.borderTopColor);
      var exterior = fondo(campo.parentElement, win);
      var r = ratio(mezclar(borde, exterior), exterior);
      if (parseFloat(cs.borderTopWidth) === 0 || r < 3) {
        fallos.push({ tipo: 'límite de campo', elemento: describir(campo), color: hex(borde), fondo: hex(exterior), ratio: r.toFixed(2), minimo: 3 });
      }
    });

    /* Indicador de foco. El foco por programa en un marco no activa
       :focus-visible, así que se copian esas reglas a una clase temporal
       (.auditoria-foco) y se mide el contorno que producen. */
    var copia = doc.createElement('style');
    doc.head.appendChild(copia);
    Array.prototype.forEach.call(doc.styleSheets, function (hoja) {
      var reglas;
      try { reglas = hoja.cssRules; } catch (e) { return; }
      (function recorrer(lista, prefijo, sufijo) {
        Array.prototype.forEach.call(lista, function (regla) {
          if (regla.cssRules && regla.conditionText !== undefined) {
            recorrer(regla.cssRules, prefijo + '@media ' + regla.conditionText + '{', sufijo + '}');
          } else if (regla.selectorText && regla.selectorText.indexOf(':focus-visible') !== -1) {
            var selector = regla.selectorText.replace(/:focus-visible/g, '.auditoria-foco');
            try { copia.sheet.insertRule(prefijo + selector + '{' + regla.style.cssText + '}' + sufijo, copia.sheet.cssRules.length); } catch (e) { /* regla no copiable */ }
          }
        });
      })(reglas, '', '');
    });
    Array.prototype.forEach.call(doc.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary'), function (control) {
      if (!visible(control, win)) { return; }
      control.classList.add('auditoria-foco');
      var cs = win.getComputedStyle(control);
      var limpiar = function () { control.classList.remove('auditoria-foco'); };
      var exterior = fondo(control.parentElement, win);
      var anchoContorno = parseFloat(cs.outlineWidth);
      var contorno = rgba(cs.outlineColor);
      if (cs.outlineStyle === 'none' || !anchoContorno || !contorno) {
        fallos.push({ tipo: 'foco sin contorno', elemento: describir(control), ratio: '0', minimo: 3 });
        limpiar();
        return;
      }
      var r = ratio(mezclar(contorno, exterior), exterior);
      if (r < 3) {
        fallos.push({ tipo: 'foco', elemento: describir(control), color: hex(contorno), fondo: hex(exterior), ratio: r.toFixed(2), minimo: 3 });
      }
      limpiar();
    });
    copia.remove();
    return fallos;
  }

  function cargar(ruta) {
    return new Promise(function (resolver) {
      var marco = document.createElement('iframe');
      marco.style.cssText = 'width:1280px;height:900px;position:absolute;left:-9999px;top:0';
      marco.onload = function () {
        /* Con el marco enfocado, el foco por programa activa :focus-visible */
        marco.contentWindow.focus();
        setTimeout(function () { resolver(marco); }, 400);
      };
      marco.src = ruta;
      document.body.appendChild(marco);
    });
  }

  var PAGINAS = [
    'index.html', 'test.html', 'huella.html', 'limpieza.html', 'limpieza.html?guia=cuentas',
    'aprender.html', 'aprender.html?q=xyz', 'aprender.html?guia=ia'
  ];

  async function ejecutar(opciones) {
    var temas = (opciones && opciones.temas) || ['claro', 'oscuro'];
    var paginas = (opciones && opciones.paginas) || PAGINAS;
    var temaPrevio = localStorage.getItem('ctrlme-tema');
    var informe = [];
    for (var t = 0; t < temas.length; t++) {
      localStorage.setItem('ctrlme-tema', temas[t]);
      for (var p = 0; p < paginas.length; p++) {
        var marco = await cargar(paginas[p]);
        var fallos = auditarDocumento(marco.contentDocument);
        informe.push({ tema: temas[t], pagina: paginas[p], fallos: fallos });
        marco.remove();
      }
    }
    if (temaPrevio === null) { localStorage.removeItem('ctrlme-tema'); } else { localStorage.setItem('ctrlme-tema', temaPrevio); }
    return informe;
  }

  window.CtrlMeAuditoria = { ejecutar: ejecutar, auditarDocumento: auditarDocumento, ratio: ratio };
})();
