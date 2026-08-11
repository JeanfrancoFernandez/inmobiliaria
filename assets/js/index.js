document.addEventListener("DOMContentLoaded", () => {
  const { venta, alquiler } = window.INMOBILIARIA_DATOS;
  const { renderizarPropiedades } = window.InmobiliariaUI;

  // La página principal debe mostrar como máximo tres elementos de cada arreglo.
  renderizarPropiedades(venta, "contenedor-venta", "venta", 3);
  renderizarPropiedades(alquiler, "contenedor-alquiler", "alquiler", 3);
});

