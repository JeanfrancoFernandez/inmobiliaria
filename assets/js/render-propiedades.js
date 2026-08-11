/**
 * Formatea un monto como moneda chilena sin decimales.
 * @param {number} valor
 * @returns {string}
 */
function formatearPrecio(valor) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(valor);
}

/**
 * Crea el HTML de los estados de una propiedad.
 * Los condicionales cambian texto, icono y clase visual según smoke y pets.
 * @param {{ smoke: boolean, pets: boolean }} propiedad
 * @returns {string}
 */
function crearEstados(propiedad) {
  let estadoFumar;
  let estadoMascotas;

  if (propiedad.smoke) {
    estadoFumar = {
      clase: "status--allowed",
      icono: "🚬",
      mensaje: "Se permite fumar",
    };
  } else {
    estadoFumar = {
      clase: "status--denied",
      icono: "🚭",
      mensaje: "No se permite fumar",
    };
  }

  if (propiedad.pets) {
    estadoMascotas = {
      clase: "status--allowed",
      icono: "🐾",
      mensaje: "Mascotas permitidas",
    };
  } else {
    estadoMascotas = {
      clase: "status--denied",
      icono: "🚫",
      mensaje: "No se permiten mascotas",
    };
  }

  return `
    <ul class="property-status" aria-label="Reglas de la propiedad">
      <li class="status ${estadoFumar.clase}">
        <span class="status__icon" aria-hidden="true">${estadoFumar.icono}</span>
        <span>${estadoFumar.mensaje}</span>
      </li>
      <li class="status ${estadoMascotas.clase}">
        <span class="status__icon" aria-hidden="true">${estadoMascotas.icono}</span>
        <span>${estadoMascotas.mensaje}</span>
      </li>
    </ul>
  `;
}

/**
 * Genera la tarjeta HTML de una propiedad.
 * @param {object} propiedad
 * @param {string} tipo
 * @returns {string}
 */
function crearTarjetaPropiedad(propiedad, tipo) {
  const etiquetaTipo = tipo === "venta" ? "En venta" : "En alquiler";
  const costoAccesible = tipo === "venta" ? "Precio de venta" : "Arriendo mensual";

  return `
    <article class="property-card">
      <div class="property-card__media">
        <img
          class="property-card__image"
          src="${propiedad.src}"
          alt="Vista de ${propiedad.nombre}"
          loading="lazy"
          data-fallback="assets/img/property-placeholder.svg"
        />
        <span class="property-card__tag">${etiquetaTipo}</span>
      </div>
      <div class="property-card__body">
        <h3>${propiedad.nombre}</h3>
        <p class="property-card__description">${propiedad.descripcion}</p>
        <ul class="property-details" aria-label="Detalles de la propiedad">
          <li>
            <span aria-hidden="true">📍</span>
            <span>${propiedad.ubicacion}</span>
          </li>
          <li>
            <span aria-hidden="true">🛏️</span>
            <span>${propiedad.habitaciones} ${propiedad.habitaciones === 1 ? "habitación" : "habitaciones"}</span>
          </li>
        </ul>
        <p class="property-card__price">
          <span class="sr-only">${costoAccesible}: </span>${formatearPrecio(propiedad.costo)}
          ${tipo === "alquiler" ? '<span class="property-card__period">/ mes</span>' : ""}
        </p>
        ${crearEstados(propiedad)}
      </div>
    </article>
  `;
}

/**
 * Recorre un arreglo y agrega las tarjetas al DOM usando innerHTML.
 * @param {object[]} propiedades
 * @param {string} idContenedor
 * @param {string} tipo
 * @param {number} [limite]
 */
function renderizarPropiedades(propiedades, idContenedor, tipo, limite = propiedades.length) {
  const contenedor = document.getElementById(idContenedor);

  if (!contenedor) {
    console.warn(`No se encontró el contenedor #${idContenedor}.`);
    return;
  }

  const propiedadesVisibles = propiedades.slice(0, limite);
  let template = "";

  // Ciclo solicitado por la pauta para recorrer los objetos del arreglo.
  for (const propiedad of propiedadesVisibles) {
    template += crearTarjetaPropiedad(propiedad, tipo);
  }

  // Inserción de las tarjetas dinámicas en la página.
  contenedor.innerHTML = template;

  // Si una imagen externa falla, se muestra el recurso local de respaldo.
  const imagenes = contenedor.querySelectorAll("img[data-fallback]");
  for (const imagen of imagenes) {
    imagen.addEventListener("error", () => {
      imagen.src = imagen.dataset.fallback;
    }, { once: true });
  }
}

window.InmobiliariaUI = Object.freeze({
  formatearPrecio,
  crearEstados,
  crearTarjetaPropiedad,
  renderizarPropiedades,
});

