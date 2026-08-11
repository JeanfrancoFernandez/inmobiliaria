document.addEventListener("DOMContentLoaded", () => {
  const { alquiler } = window.INMOBILIARIA_DATOS;
  window.InmobiliariaUI.renderizarPropiedades(
    alquiler,
    "contenedor-alquiler",
    "alquiler"
  );
});

