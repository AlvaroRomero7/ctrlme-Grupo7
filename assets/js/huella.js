
"use strict";

/* =========================================
   CTRL+ME - MI HUELLA DIGITAL
   Registro manual de informacion
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const CLAVE = "ctrlme_huella_v1";

  const categorias = {
    personales: {
      nombre: "Datos personales",
      descripcion: "Información que puede identificarte, como tu nombre o datos de contacto."
    },
    sociales: {
      nombre: "Redes y vida social",
      descripcion: "Perfiles, publicaciones y contenido que compartes con otras personas."
    },
    comportamiento: {
      nombre: "Actividad y comportamiento",
      descripcion: "Hábitos, intereses y actividad que decides registrar."
    },
    profesionales: {
      nombre: "Información profesional",
      descripcion: "Estudios, experiencia laboral y perfiles profesionales."
    }
  };

  const formulario = document.getElementById("huella-form");
  const campoId = document.getElementById("huella-id");
  const campoNombre = document.getElementById("huella-nombre");
  const campoCategoria = document.getElementById("huella-categoria");
  const campoVisibilidad = document.getElementById("huella-visibilidad");
  const campoDetalles = document.getElementById("huella-detalles");

  const botonGuardar = document.getElementById("huella-guardar");
  const botonCancelar = document.getElementById("huella-cancelar");

  const resumen = document.getElementById("huella-resumen");
  const total = document.getElementById("huella-total");
  const lista = document.getElementById("huella-lista");
  const mensaje = document.getElementById("huella-mensaje");
  const filtros = document.querySelectorAll(".huella__filtro");

  let elementos = [];
  let filtroActual = "todas";

  // Cargar los datos guardados en este navegador
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE) || "[]");

    if (Array.isArray(guardados)) {
      elementos = guardados.filter(elemento =>
        elemento &&
        typeof elemento.id === "string" &&
        typeof elemento.nombre === "string" &&
        Object.hasOwn(categorias, elemento.categoria)
      );
    }
  } catch (error) {
    console.warn("No se pudieron cargar los datos de Huella.", error);
  }

  // Guardar en el navegador
  function guardarDatos() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(elementos));
      return true;
    } catch (error) {
      mostrarMensaje("No se han podido guardar los cambios en este navegador.");
      return false;
    }
  }

  function mostrarMensaje(texto) {
    mensaje.textContent = texto;
  }

  function crearElemento(etiqueta, clase, texto) {
    const nodo = document.createElement(etiqueta);

    if (clase) {
      nodo.className = clase;
    }

    nodo.textContent = texto;
    return nodo;
  }

  // Actualizar resumen de categorias
  function mostrarResumen() {
    resumen.replaceChildren();

    const cantidad = elementos.length;

    total.textContent =
      cantidad === 1
        ? "1 elemento registrado"
        : `${cantidad} elementos registrados`;

    Object.entries(categorias).forEach(([clave, categoria]) => {
      const cantidadCategoria = elementos.filter(
        elemento => elemento.categoria === clave
      ).length;

      const tarjeta = document.createElement("article");
      tarjeta.className = "huella__categoria";

      tarjeta.append(
        crearElemento("h3", "", categoria.nombre),
        crearElemento("span", "huella__numero", String(cantidadCategoria)),
        crearElemento("p", "", categoria.descripcion)
      );

      resumen.appendChild(tarjeta);
    });
  }

  // Crear tarjeta de un elemento registrado
  function crearTarjeta(elemento) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "huella__elemento";

    const titulo = crearElemento("h3", "", elemento.nombre);

    const categoria = crearElemento(
      "span",
      "huella__etiqueta",
      categorias[elemento.categoria].nombre
    );

    const visibilidad = crearElemento(
      "p",
      "",
      `Visibilidad: ${elemento.visibilidad || "No lo sé"}`
    );

    const detalles = document.createElement("p");

    if (elemento.detalles) {
      detalles.textContent = elemento.detalles;
    } else {
      detalles.textContent = "Sin detalles adicionales.";
    }

    const acciones = document.createElement("div");
    acciones.className = "huella__acciones";

    const botonEditar = crearElemento(
      "button",
      "huella__accion",
      "Editar"
    );
    botonEditar.type = "button";
    botonEditar.addEventListener("click", () => editarElemento(elemento.id));

    const botonEliminar = crearElemento(
      "button",
      "huella__accion huella__accion--eliminar",
      "Eliminar"
    );
    botonEliminar.type = "button";
    botonEliminar.addEventListener("click", () => eliminarElemento(elemento.id));

    acciones.append(botonEditar, botonEliminar);
    tarjeta.append(titulo, categoria, visibilidad, detalles, acciones);

    return tarjeta;
  }

  // Mostrar listado filtrado
  function mostrarLista() {
    lista.replaceChildren();

    const visibles = elementos.filter(elemento =>
      filtroActual === "todas" || elemento.categoria === filtroActual
    );

    if (visibles.length === 0) {
      const texto =
        elementos.length === 0
          ? "Todavía no has registrado información. Utiliza el formulario para añadir tu primer elemento."
          : "No hay elementos en esta categoría.";

      lista.appendChild(crearElemento("p", "huella__vacio", texto));
      return;
    }

    visibles.forEach(elemento => {
      lista.appendChild(crearTarjeta(elemento));
    });
  }

  function actualizarPantalla() {
    mostrarResumen();
    mostrarLista();
  }

  // Limpiar el formulario
  function limpiarFormulario() {
    formulario.reset();
    campoId.value = "";
    botonGuardar.textContent = "Guardar información";
    botonCancelar.hidden = true;
  }

  // Crear o modificar informacion
  formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    if (!formulario.reportValidity()) {
      return;
    }

    const nombre = campoNombre.value.trim();
    const categoria = campoCategoria.value;

    if (!nombre || !Object.hasOwn(categorias, categoria)) {
      mostrarMensaje("Comprueba el nombre y la categoría.");
      return;
    }

    const datos = {
      nombre,
      categoria,
      visibilidad: campoVisibilidad.value,
      detalles: campoDetalles.value.trim()
    };

    const anteriores = elementos.map(elemento => ({ ...elemento }));
    const editando = Boolean(campoId.value);

    if (editando) {
      const indice = elementos.findIndex(
        elemento => elemento.id === campoId.value
      );

      if (indice === -1) {
        mostrarMensaje("No se ha encontrado el elemento que quieres editar.");
        return;
      }

      elementos[indice] = {
        ...elementos[indice],
        ...datos
      };
    } else {
      const id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;

      elementos.push({ id, ...datos });
    }

    if (!guardarDatos()) {
      elementos = anteriores;
      actualizarPantalla();
      return;
    }

    limpiarFormulario();
    actualizarPantalla();

    mostrarMensaje(
      editando
        ? "Información actualizada correctamente."
        : "Información añadida correctamente."
    );
  });

  // Cargar datos en el formulario para editarlos
  function editarElemento(id) {
    const elemento = elementos.find(item => item.id === id);

    if (!elemento) return;

    campoId.value = elemento.id;
    campoNombre.value = elemento.nombre;
    campoCategoria.value = elemento.categoria;
    campoVisibilidad.value = elemento.visibilidad || "No lo sé";
    campoDetalles.value = elemento.detalles || "";

    botonGuardar.textContent = "Guardar cambios";
    botonCancelar.hidden = false;

    mostrarMensaje("Estás editando un elemento.");

    formulario.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    campoNombre.focus({ preventScroll: true });
  }

  // Eliminar informacion
  function eliminarElemento(id) {
    const elemento = elementos.find(item => item.id === id);

    if (!elemento) return;

    const confirmar = window.confirm(
      `¿Quieres eliminar "${elemento.nombre}" de tu huella digital?`
    );

    if (!confirmar) return;

    const anteriores = [...elementos];

    elementos = elementos.filter(item => item.id !== id);

    if (!guardarDatos()) {
      elementos = anteriores;
      actualizarPantalla();
      return;
    }

    if (campoId.value === id) {
      limpiarFormulario();
    }

    actualizarPantalla();
    mostrarMensaje("Elemento eliminado correctamente.");
  }

  // Cancelar edicion
  botonCancelar.addEventListener("click", () => {
    limpiarFormulario();
    mostrarMensaje("Edición cancelada.");
  });

  // Filtrar por categoria
  filtros.forEach(boton => {
    boton.addEventListener("click", () => {
      filtroActual = boton.dataset.filtro;

      filtros.forEach(filtro => {
        filtro.setAttribute(
          "aria-pressed",
          String(filtro === boton)
        );
      });

      mostrarLista();
    });
  });

  // Primera visualizacion
  actualizarPantalla();
});
