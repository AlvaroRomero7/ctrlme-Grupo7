/* ==========================================================================
   Ctrl+Me · Módulo Aprender (RF07–RF10)
   - Listado de guías con búsqueda por palabras y filtro por tema.
   - Vista de detalle en la misma página (no modal), con dirección propia
     (?guia=...) para que el botón Atrás del navegador sea coherente.
   - La consulta y el tema se conservan en la dirección (?q=...&tema=...).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Datos: temas ---------- */
  var TEMAS = {
    todos: 'Todos',
    privacidad: 'Privacidad',
    cuentas: 'Cuentas',
    ia: 'Inteligencia artificial',
    suplantacion: 'Suplantación y contenido personal'
  };

  /* ---------- Datos: píldoras (RF08) ----------
     Todo el texto es educativo y general. Los ejemplos son ficticios
     y no describen menús concretos de ninguna plataforma. */
  var GUIAS = [
    {
      id: 'visibilidad',
      tema: 'privacidad',
      titulo: 'Controla quién ve tus publicaciones',
      descripcion: 'Revisa la audiencia de tus publicaciones y de tu perfil antes y después de compartir.',
      minutos: 3,
      introduccion: [
        'Muchas redes sociales permiten elegir quién puede ver cada publicación: cualquier persona, solo tus contactos o solo tú. A esa elección se le suele llamar audiencia.',
        'Si no la revisas, una foto pensada para tus amistades puede quedar al alcance de personas que no conoces. Además, una imagen puede mostrar más de lo que parece, como el nombre de tu calle o tu centro de estudios.'
      ],
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'Antes de publicar, busca junto al botón de publicar quién podrá verlo y comprueba qué opción está marcada.',
        'Revisa qué partes de tu perfil son visibles: foto, biografía, lista de contactos, centro de estudios o lugar de trabajo.',
        'Repasa tus publicaciones antiguas y cambia la audiencia de las que muestran más información sobre ti.',
        'Fíjate en lo que aparece en tus fotos además de ti: matrículas, documentos, el portal de tu casa o carteles con nombres de calles.',
        'Si no encuentras una opción, consulta la ayuda oficial del servicio. Los menús cambian con el tiempo y pueden ser distintos en el móvil y en el ordenador.'
      ],
      ejemplo: {
        texto: [
          'Una persona quiere compartir las fotos de una excursión solo con sus amistades. Antes de pulsar «Publicar» comprueba la audiencia y la cambia de «Público» a «Amigos». También ve que al fondo se lee el nombre de su calle, así que recorta esa parte de la imagen.'
        ],
        imagen: 'assets/img/aprender-visibilidad.svg',
        ancho: 480,
        alto: 470,
        alt: 'Publicación ficticia con el selector de audiencia en «Amigos» y el nombre de una calle marcado en la foto.',
        pie: 'Ilustración del ejemplo. La marca 1 señala un cartel con el nombre de la calle que se ve en la foto. La marca 2 señala la pregunta «¿Quién puede verlo?» con tres opciones: «Público: cualquier persona», «Amigos: solo tus contactos», que aparece elegida, y «Solo yo».'
      },
      terminos: [
        ['Audiencia', 'Personas que pueden ver una publicación o un dato de tu perfil.'],
        ['Perfil público', 'Perfil cuyo contenido puede ver cualquier persona que lo visite, aunque no sea tu contacto.']
      ]
    },
    {
      id: 'cuentas',
      tema: 'cuentas',
      titulo: 'Protege tus cuentas',
      descripcion: 'Usa contraseñas distintas y activa la verificación en dos pasos en tus cuentas más importantes.',
      minutos: 4,
      introduccion: [
        'Si usas la misma contraseña en varias cuentas y una de ellas se filtra, quien la consiga puede probarla en las demás. Una filtración ocurre cuando los datos de un servicio quedan expuestos sin permiso.',
        'Usar contraseñas diferentes y añadir un segundo paso al iniciar sesión reduce ese riesgo, aunque ninguna medida lo elimina por completo.'
      ],
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'Empieza por las cuentas más importantes: el correo electrónico (sirve para recuperar las demás), la banca y las redes sociales.',
        'Usa una contraseña distinta para cada cuenta. Una frase larga con varias palabras suele ser más fácil de recordar que una combinación corta de símbolos.',
        'Si te cuesta recordarlas, valora usar un gestor de contraseñas: una aplicación que las guarda protegidas y te ayuda a crearlas.',
        'Activa la verificación en dos pasos cuando el servicio la ofrezca. Además de la contraseña, te pedirá una segunda prueba, como un código en el móvil.',
        'No compartas nunca los códigos de verificación que recibes, aunque te los pida alguien que dice ser del servicio.',
        'Revisa tus datos de recuperación (correo y teléfono alternativos) y mantenlos actualizados.'
      ],
      ejemplo: {
        texto: [
          'Al entrar en una cuenta de correo ficticia, después de escribir la contraseña el servicio pide un código de seis cifras enviado al móvil. Aunque alguien conociera la contraseña, también necesitaría ese código para entrar.',
          'Ctrl+Me nunca te pedirá tus contraseñas ni tus códigos.'
        ],
        imagen: 'assets/img/aprender-cuentas.svg',
        ancho: 640,
        alto: 420,
        alt: 'Inicio de sesión ficticio en dos pantallas: primero la contraseña y después un código de seis cifras.',
        pie: 'Ilustración del ejemplo. Pantalla «Paso 1: contraseña»: correo persona@ejemplo.es, contraseña oculta y botón «Siguiente». Pantalla «Paso 2: código»: pide el código enviado al móvil, muestra 4 8 1 2 9 3 y avisa: «No compartas este código con nadie, aunque te lo pidan». Todos los datos son inventados.'
      },
      terminos: [
        ['Verificación en dos pasos', 'Segunda comprobación además de la contraseña, por ejemplo un código que llega al móvil. También se llama autenticación en dos factores.'],
        ['Gestor de contraseñas', 'Aplicación que guarda tus contraseñas protegidas con una clave principal y te ayuda a crear contraseñas distintas.'],
        ['Filtración de datos', 'Situación en la que información de un servicio, como correos o contraseñas, queda expuesta sin autorización.']
      ]
    },
    {
      id: 'ia',
      tema: 'ia',
      titulo: 'Cuida tus datos al usar IA',
      descripcion: 'Qué datos conviene no escribir en un chat de inteligencia artificial y cómo pedir ayuda sin compartirlos.',
      minutos: 3,
      introduccion: [
        'Los asistentes de inteligencia artificial (IA) generan respuestas a partir de lo que escribes o subes. Según el servicio y su configuración, esa información puede guardarse en tu historial, revisarse para mejorar el sistema o conservarse durante un tiempo.',
        'Por eso conviene escribir solo lo necesario para obtener la respuesta.'
      ],
      listaExtra: {
        titulo: 'Datos que conviene no compartir',
        elementos: [
          'Número del DNI, pasaporte u otros documentos de identidad.',
          'Contraseñas y códigos de verificación.',
          'Datos bancarios o de tarjetas.',
          'Tu dirección o tu ubicación exacta.',
          'Información sobre tu salud.',
          'Datos de otras personas sin su permiso.',
          'Fotos de documentos o capturas en las que se vean datos personales.'
        ]
      },
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'Antes de enviar un mensaje, reléelo y quita los datos que no hacen falta para la respuesta.',
        'Sustituye los datos reales por expresiones generales, como «una persona de mi familia» o «[mi ciudad]».',
        'Recorta o tapa los datos de las imágenes y documentos antes de subirlos.',
        'Consulta la configuración de privacidad del servicio: algunos permiten borrar el historial o decidir si tus conversaciones se usan para entrenar el sistema.'
      ],
      ejemplo: {
        texto: [
          'Una persona necesita redactar una reclamación por una factura de la luz duplicada. En lugar de escribir su nombre, su DNI y su dirección, pide al asistente un texto con huecos y después completa sus datos en el documento, fuera del chat.'
        ],
        imagen: 'assets/img/aprender-ia.svg',
        ancho: 560,
        alto: 512,
        alt: 'Comparación de dos mensajes ficticios a un asistente de IA: uno con datos personales y otro sin ellos.',
        pie: 'Ilustración del ejemplo. Arriba, marcado como «Evita», un mensaje que incluye nombre y apellidos, número del DNI y dirección completa. Abajo, marcado como «Mejor así», un mensaje que solo pide la reclamación y deja huecos para los datos.'
      },
      terminos: [
        ['Inteligencia artificial (IA) generativa', 'Sistemas que crean textos, imágenes o audio a partir de las instrucciones que escribes.'],
        ['Dato personal', 'Información que identifica a una persona o permite identificarla, como su nombre, su cara, su voz o su DNI.'],
        ['Entrenar un sistema', 'Usar datos para ajustar y mejorar el funcionamiento de una IA.']
      ]
    },
    {
      id: 'suplantacion',
      tema: 'suplantacion',
      titulo: 'Reconoce una suplantación de identidad',
      descripcion: 'Señales para detectar mensajes o perfiles que se hacen pasar por otra persona, empresa o entidad.',
      minutos: 4,
      introduccion: [
        'Hay suplantación de identidad cuando alguien se hace pasar por otra persona, una empresa o un organismo para conseguir datos, dinero o acceso a tus cuentas.',
        'Puede llegar por SMS, correo, aplicaciones de mensajería o redes sociales. A veces usa perfiles falsos de personas que conoces.'
      ],
      listaExtra: {
        titulo: 'Señales de alerta',
        elementos: [
          'Urgencia o amenaza: «tu cuenta se bloqueará hoy».',
          'Un remitente o una dirección web que no coincide exactamente con la oficial.',
          'Peticiones de contraseñas, códigos de verificación o datos bancarios.',
          'Enlaces o archivos que no esperabas.',
          'Un perfil recién creado de alguien conocido que te pide dinero o un favor urgente.'
        ]
      },
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'No pulses el enlace ni contestes desde el propio mensaje.',
        'Comprueba por otra vía: abre la aplicación oficial o escribe tú la dirección de la web. Si el mensaje parece de alguien conocido, llámale.',
        'Si ya has compartido una contraseña, cámbiala cuanto antes desde la web o la aplicación oficial y revisa la actividad de la cuenta.',
        'Denuncia el mensaje o el perfil en la plataforma donde lo recibiste. Si se hacen pasar por ti, avisa a tus contactos.'
      ],
      ejemplo: {
        texto: [
          'Llega un SMS que dice ser de «BancoEjemplo». Mete prisa, incluye un enlace que no es la web oficial y pide un código. En lugar de pulsar el enlace, la persona abre la aplicación oficial de su banco para comprobar si hay algún aviso real.'
        ],
        imagen: 'assets/img/aprender-suplantacion.svg',
        ancho: 640,
        alto: 450,
        alt: 'SMS ficticio de «BancoEjemplo» con cuatro señales de suplantación numeradas.',
        pie: 'Ilustración del ejemplo. El mensaje dice: «AVISO: su cuenta será bloqueada HOY. Verifique sus datos aquí» seguido de un enlace y la petición de un código. Señales marcadas: 1, urgencia o amenaza; 2, enlace que no es la web oficial; 3, petición de un código; 4, remitente dudoso, porque el nombre que aparece se puede falsificar.'
      },
      terminos: [
        ['Suplantación de identidad', 'Hacerse pasar por otra persona o entidad para engañar.'],
        ['Phishing', 'Engaño con mensajes que imitan a una entidad conocida para conseguir datos. Cuando llega por SMS se suele llamar smishing.'],
        ['Dirección web', 'Texto que identifica una página, como www.ejemplo.es. Un pequeño cambio en ese texto puede llevar a una web falsa.']
      ],
      ayuda: [
        {
          texto: 'Tu Ayuda en Ciberseguridad de INCIBE (teléfono 017)',
          url: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad',
          detalle: 'Servicio gratuito y confidencial para consultar dudas o problemas de ciberseguridad.'
        }
      ]
    },
    {
      id: 'contenido',
      tema: 'suplantacion',
      titulo: 'Qué hacer si usan tus fotos o vídeos sin permiso',
      descripcion: 'Pasos para actuar si alguien publica, comparte o modifica imágenes tuyas sin tu consentimiento.',
      minutos: 4,
      introduccion: [
        'Alguien puede publicar una foto o un vídeo tuyo sin preguntarte, usarlo en un perfil falso o modificarlo con herramientas de inteligencia artificial.',
        'Actuar con orden te ayuda a pedir que se retire y a buscar apoyo. No es culpa tuya.'
      ],
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'No respondas a quien lo ha publicado si te presiona o te amenaza.',
        'Guarda pruebas antes de que desaparezcan: capturas de pantalla en las que se vean el contenido, la fecha, el perfil que lo publicó y la dirección (enlace) de la publicación.',
        'Usa la opción de denunciar o reportar de la plataforma y elige el motivo que mejor encaje, por ejemplo contenido publicado sin permiso o suplantación.',
        'Pide ayuda a una persona de confianza. Si eres menor de edad, cuéntaselo a una persona adulta.',
        'Si el contenido es sexual o violento, puedes pedir su retirada urgente a la Agencia Española de Protección de Datos (AEPD) a través de su Canal prioritario.',
        'Si crees que puede tratarse de un delito, puedes informarte o presentar una denuncia ante la Policía Nacional, la Guardia Civil o la policía de tu comunidad autónoma.'
      ],
      ejemplo: {
        texto: [
          'Una persona descubre que un perfil desconocido usa una foto suya. Hace capturas en las que se ven la foto, la fecha y el nombre del perfil, copia el enlace, denuncia el perfil en la plataforma eligiendo el motivo «suplantación» y se lo cuenta a alguien de confianza.'
        ],
        imagen: 'assets/img/aprender-contenido.svg',
        ancho: 480,
        alto: 500,
        alt: 'Esquema ficticio de tres pasos: guardar pruebas, denunciar en la plataforma y pedir ayuda.',
        pie: 'Ilustración del ejemplo. Paso 1, «Guarda pruebas»: una captura con la fecha, el perfil que lo publicó y el enlace. Paso 2, «Denuncia en la plataforma»: un botón «Denunciar» y la elección del motivo. Paso 3, «Pide ayuda»: una persona de confianza y los canales oficiales de ayuda.'
      },
      terminos: [
        ['Consentimiento', 'Permiso que das de forma libre para que alguien use tu imagen o tu información.'],
        ['Ultrasuplantación (deepfake)', 'Imagen, vídeo o audio creado o modificado con IA para que parezca que una persona dice o hace algo que no ha hecho.'],
        ['Denunciar en la plataforma', 'Avisar al servicio para que revise un contenido según sus normas. No es lo mismo que una denuncia ante la policía.']
      ],
      ayuda: [
        {
          texto: 'Canal prioritario de la AEPD',
          url: 'https://www.aepd.es/canalprioritario',
          detalle: 'Para pedir la retirada urgente de fotos, vídeos o audios de contenido sexual o violento publicados sin permiso.'
        },
        {
          texto: 'Tu Ayuda en Ciberseguridad de INCIBE (teléfono 017)',
          url: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad',
          detalle: 'Servicio gratuito y confidencial para consultar dudas o problemas de ciberseguridad.'
        }
      ]
    }
  ];

  /* ---------- Referencias al DOM ---------- */
  var normalizar = window.CtrlMe ? window.CtrlMe.normalizarTexto : function (t) {
    return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  };
  var anunciar = window.CtrlMe ? window.CtrlMe.anunciar : function (region, mensaje) {
    region.textContent = mensaje;
  };

  var vistaListado = document.getElementById('vista-listado');
  var vistaGuia = document.getElementById('vista-guia');
  var tituloListado = document.getElementById('titulo-aprender');
  var formulario = document.getElementById('form-busqueda');
  var campo = document.getElementById('campo-busqueda');
  var botonesFiltro = Array.prototype.slice.call(document.querySelectorAll('.filtro'));
  var botonRestablecer = document.getElementById('boton-restablecer');
  var tituloResultados = document.getElementById('titulo-resultados');
  var estadoResultados = document.getElementById('estado-resultados');
  var sinResultados = document.getElementById('sin-resultados');
  var textoSinResultados = document.getElementById('texto-sin-resultados');
  var botonMostrarTodas = document.getElementById('boton-mostrar-todas');
  var lista = document.getElementById('lista-guias');
  var avisoNoEncontrada = document.getElementById('aviso-guia-no-encontrada');

  var TITULO_BASE = 'Ctrl+Me';
  var ruta = window.location.pathname;

  /* Estado actual del listado y de la vista */
  var estado = { q: '', tema: 'todos' };
  var guiaActual = null;

  /* ---------- Utilidades ---------- */
  function buscarGuia(id) {
    for (var i = 0; i < GUIAS.length; i++) {
      if (GUIAS[i].id === id) {
        return GUIAS[i];
      }
    }
    return null;
  }

  function temaValido(tema) {
    return Object.prototype.hasOwnProperty.call(TEMAS, tema) ? tema : 'todos';
  }

  function crearURL(params) {
    var busqueda = new URLSearchParams();
    if (params.guia) {
      busqueda.set('guia', params.guia);
    }
    if (params.q) {
      busqueda.set('q', params.q);
    }
    if (params.tema && params.tema !== 'todos') {
      busqueda.set('tema', params.tema);
    }
    var cadena = busqueda.toString();
    return ruta + (cadena ? '?' + cadena : '');
  }

  function leerURL() {
    var params = new URLSearchParams(window.location.search);
    return {
      guia: params.get('guia') || '',
      q: (params.get('q') || '').trim(),
      tema: temaValido(params.get('tema') || 'todos')
    };
  }

  function escaparHTML(texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function plural(n, singular, varios) {
    return n === 1 ? singular : varios;
  }

  /* ---------- Filtrado (RF07) ---------- */
  function filtrarGuias(q, tema) {
    var palabras = normalizar(q).split(/\s+/).filter(Boolean);
    return GUIAS.filter(function (guia) {
      if (tema !== 'todos' && guia.tema !== tema) {
        return false;
      }
      var texto = normalizar(guia.titulo + ' ' + guia.descripcion);
      return palabras.every(function (palabra) {
        return texto.indexOf(palabra) !== -1;
      });
    });
  }

  function mensajeResultados(n, q, tema) {
    var criterios = '';
    if (q) {
      criterios += ' para «' + q + '»';
    }
    if (tema !== 'todos') {
      criterios += ' en el tema ' + TEMAS[tema];
    }
    if (n === 0) {
      return 'No se ha encontrado ninguna guía' + criterios + '.';
    }
    if (!criterios) {
      return 'Se muestran las ' + n + ' guías disponibles.';
    }
    return n + ' ' + plural(n, 'guía encontrada', 'guías encontradas') + criterios + '.';
  }

  /* ---------- Pintar el listado ---------- */
  function crearTarjeta(guia) {
    var href = crearURL({ guia: guia.id, q: estado.q, tema: estado.tema });
    return '' +
      '<li>' +
        '<article class="tarjeta tarjeta-guia">' +
          '<h3 class="tarjeta-guia__titulo">' + escaparHTML(guia.titulo) + '</h3>' +
          '<p class="tarjeta-guia__tema"><span class="solo-lector">Tema: </span><span class="etiqueta">' + escaparHTML(TEMAS[guia.tema]) + '</span></p>' +
          '<p>' + escaparHTML(guia.descripcion) + '</p>' +
          '<p class="tarjeta-guia__meta">' +
            '<svg class="tarjeta-guia__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' +
            'Lectura estimada: ' + guia.minutos + ' min' +
          '</p>' +
          '<a class="boton boton--secundario tarjeta-guia__enlace" href="' + escaparHTML(href) + '" data-guia="' + guia.id + '">' +
            'Leer la guía<span class="solo-lector"> «' + escaparHTML(guia.titulo) + '»</span>' +
            '<svg class="boton__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>' +
          '</a>' +
        '</article>' +
      '</li>';
  }

  function actualizarControles() {
    campo.value = estado.q;
    botonesFiltro.forEach(function (boton) {
      boton.setAttribute('aria-pressed', boton.getAttribute('data-tema') === estado.tema ? 'true' : 'false');
    });
  }

  function pintarListado(anunciarCambio) {
    var encontradas = filtrarGuias(estado.q, estado.tema);
    lista.innerHTML = encontradas.map(crearTarjeta).join('');
    lista.hidden = encontradas.length === 0;
    sinResultados.hidden = encontradas.length !== 0;

    if (encontradas.length === 0) {
      textoSinResultados.textContent = 'Prueba con otras palabras, revisa cómo están escritas o elige otro tema.';
    }

    var mensaje = mensajeResultados(encontradas.length, estado.q, estado.tema);
    if (anunciarCambio) {
      anunciar(estadoResultados, mensaje);
    } else {
      estadoResultados.textContent = mensaje;
    }
  }

  /* Cambia la consulta o el tema sin crear entradas nuevas en el historial */
  function aplicarCriterios(q, tema) {
    estado.q = q;
    estado.tema = temaValido(tema);
    avisoNoEncontrada.hidden = true;
    actualizarControles();
    history.replaceState({ vista: 'listado', q: estado.q, tema: estado.tema }, '', crearURL(estado));
    pintarListado(true);
  }

  /* ---------- Pintar el detalle (RF07, RF09) ---------- */
  function htmlGuia(guia) {
    var hrefVolver = escaparHTML(crearURL({ q: estado.q, tema: estado.tema }));
    var iconoVolver = '<svg class="boton__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>';
    var partes = [];

    partes.push(
      '<p class="guia__volver"><a class="enlace-volver" href="' + hrefVolver + '" data-volver>' + iconoVolver + 'Volver a las guías</a></p>',
      '<header class="guia__cabecera">',
        '<p class="guia__tema"><span class="solo-lector">Tema: </span><span class="etiqueta">' + escaparHTML(TEMAS[guia.tema]) + '</span></p>',
        '<h1 id="titulo-guia" tabindex="-1">' + escaparHTML(guia.titulo) + '</h1>',
        '<p class="introduccion">' + escaparHTML(guia.descripcion) + '</p>',
        '<ul class="guia__meta">',
          '<li>Lectura estimada: ' + guia.minutos + ' min</li>',
          '<li>Formato: texto con ilustración</li>',
        '</ul>',
      '</header>'
    );

    partes.push('<section aria-labelledby="guia-por-que"><h2 id="guia-por-que">Por qué es importante</h2>');
    guia.introduccion.forEach(function (p) {
      partes.push('<p>' + escaparHTML(p) + '</p>');
    });
    partes.push('</section>');

    if (guia.listaExtra) {
      partes.push(
        '<section aria-labelledby="guia-extra"><h2 id="guia-extra">' + escaparHTML(guia.listaExtra.titulo) + '</h2><ul>' +
        guia.listaExtra.elementos.map(function (e) { return '<li>' + escaparHTML(e) + '</li>'; }).join('') +
        '</ul></section>'
      );
    }

    partes.push(
      '<section aria-labelledby="guia-pasos"><h2 id="guia-pasos">' + escaparHTML(guia.pasosTitulo) + '</h2><ol class="guia__pasos">' +
      guia.pasos.map(function (p) { return '<li>' + escaparHTML(p) + '</li>'; }).join('') +
      '</ol></section>'
    );

    var ej = guia.ejemplo;
    partes.push('<section class="guia__ejemplo" aria-labelledby="guia-ejemplo"><h2 id="guia-ejemplo">Ejemplo</h2>');
    ej.texto.forEach(function (p) {
      partes.push('<p>' + escaparHTML(p) + '</p>');
    });
    partes.push(
      '<figure class="figura">' +
        '<img src="' + ej.imagen + '" alt="' + escaparHTML(ej.alt) + '" width="' + ej.ancho + '" height="' + ej.alto + '">' +
        '<figcaption>' + escaparHTML(ej.pie) + '</figcaption>' +
      '</figure>' +
      '</section>'
    );

    partes.push(
      '<section class="glosario" aria-labelledby="guia-terminos"><h2 id="guia-terminos">Palabras clave</h2><dl>' +
      guia.terminos.map(function (t) {
        return '<div class="glosario__item"><dt>' + escaparHTML(t[0]) + '</dt><dd>' + escaparHTML(t[1]) + '</dd></div>';
      }).join('') +
      '</dl></section>'
    );

    if (guia.ayuda && guia.ayuda.length) {
      partes.push(
        '<section aria-labelledby="guia-ayuda"><h2 id="guia-ayuda">Dónde pedir ayuda</h2><ul class="guia__ayuda">' +
        guia.ayuda.map(function (a) {
          return '<li><a href="' + escaparHTML(a.url) + '" rel="noopener">' + escaparHTML(a.texto) + '</a>. ' + escaparHTML(a.detalle) + '</li>';
        }).join('') +
        '</ul></section>'
      );
    }

    partes.push(
      '<div class="aviso aviso--info guia__aviso">' +
        '<svg class="aviso__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5v.5"/></svg>' +
        '<p>Los ejemplos de esta guía son ficticios. Ctrl+Me no consulta tus cuentas ni muestra datos detectados sobre ti.</p>' +
      '</div>',
      '<p class="acciones"><a class="boton boton--secundario" href="' + hrefVolver + '" data-volver>' + iconoVolver + 'Volver a las guías</a></p>'
    );

    return partes.join('');
  }

  /* ---------- Cambio de vistas ---------- */
  function mostrarGuia(guia, enfocar) {
    guiaActual = guia.id;
    vistaGuia.innerHTML = htmlGuia(guia);
    vistaListado.hidden = true;
    vistaGuia.hidden = false;
    document.title = guia.titulo + ' · Aprender · ' + TITULO_BASE;
    if (enfocar) {
      window.scrollTo(0, 0);
      var titulo = document.getElementById('titulo-guia');
      titulo.focus({ preventScroll: true });
    }
  }

  function mostrarListado(guiaOrigen) {
    guiaActual = null;
    vistaGuia.hidden = true;
    vistaGuia.innerHTML = '';
    vistaListado.hidden = false;
    document.title = 'Aprender · ' + TITULO_BASE;
    actualizarControles();
    pintarListado(false);

    if (guiaOrigen) {
      // Devuelve el foco al enlace desde el que se abrió la guía
      var origen = lista.querySelector('[data-guia="' + guiaOrigen + '"]');
      if (origen) {
        origen.focus();
      } else {
        tituloListado.focus();
      }
    }
  }

  /* Aplica a la página el estado guardado en el historial o en la dirección */
  function aplicarEstado(datos, enfocar) {
    var anterior = guiaActual;
    estado.q = datos.q || '';
    estado.tema = temaValido(datos.tema || 'todos');

    var guia = datos.guia ? buscarGuia(datos.guia) : null;
    if (guia) {
      avisoNoEncontrada.hidden = true;
      mostrarGuia(guia, enfocar);
    } else {
      mostrarListado(enfocar ? anterior : null);
    }
  }

  /* ---------- Eventos ---------- */
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    aplicarCriterios(campo.value.trim(), estado.tema);
  });

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener('click', function () {
      aplicarCriterios(campo.value.trim(), boton.getAttribute('data-tema'));
    });
  });

  botonRestablecer.addEventListener('click', function () {
    aplicarCriterios('', 'todos');
  });

  botonMostrarTodas.addEventListener('click', function () {
    aplicarCriterios('', 'todos');
    // El botón desaparece: el foco pasa al encabezado de los resultados
    tituloResultados.focus();
  });

  function esClicNormal(evento) {
    return evento.button === 0 && !evento.ctrlKey && !evento.metaKey && !evento.shiftKey && !evento.altKey;
  }

  lista.addEventListener('click', function (evento) {
    var enlace = evento.target.closest('a[data-guia]');
    if (!enlace || !esClicNormal(evento)) {
      return;
    }
    var guia = buscarGuia(enlace.getAttribute('data-guia'));
    if (!guia) {
      return;
    }
    evento.preventDefault();
    history.pushState(
      { vista: 'guia', guia: guia.id, q: estado.q, tema: estado.tema, desdeListado: true },
      '',
      crearURL({ guia: guia.id, q: estado.q, tema: estado.tema })
    );
    mostrarGuia(guia, true);
  });

  vistaGuia.addEventListener('click', function (evento) {
    var enlace = evento.target.closest('a[data-volver]');
    if (!enlace || !esClicNormal(evento)) {
      return;
    }
    evento.preventDefault();
    if (history.state && history.state.desdeListado) {
      // Se llegó desde el listado: volver es lo mismo que el botón Atrás
      history.back();
      return;
    }
    // Se entró directamente a la guía: el listado se abre como una página nueva
    var origen = guiaActual;
    history.pushState({ vista: 'listado', q: estado.q, tema: estado.tema }, '', crearURL(estado));
    mostrarListado(origen);
  });

  window.addEventListener('popstate', function (evento) {
    var datos = evento.state || leerURL();
    aplicarEstado(datos, true);
  });

  /* ---------- Inicio ---------- */
  function iniciar() {
    var datos = leerURL();
    var guia = datos.guia ? buscarGuia(datos.guia) : null;

    if (datos.guia && !guia) {
      // Dirección con una guía inexistente: se muestra el listado con un aviso
      datos.guia = '';
      avisoNoEncontrada.hidden = false;
    }

    history.replaceState(
      { vista: guia ? 'guia' : 'listado', guia: guia ? guia.id : '', q: datos.q, tema: datos.tema, desdeListado: false },
      '',
      crearURL({ guia: guia ? guia.id : '', q: datos.q, tema: datos.tema })
    );
    aplicarEstado(datos, false);
  }

  iniciar();
})();
