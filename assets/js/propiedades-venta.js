document.addEventListener("DOMContentLoaded", () => {
  const { venta } = window.INMOBILIARIA_DATOS;
  window.InmobiliariaUI.renderizarPropiedades(
    venta,
    "contenedor-venta",
    "venta"
  );
});

