const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function assert(condition, message) {
  if (!condition) {
    throw new Error(`❌ ${message}`);
  }
  console.log(`✅ ${message}`);
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function countCards(html) {
  return (html.match(/<article class="property-card">/g) || []).length;
}

console.log("\nValidando requisitos del Desafío Inmobiliaria...\n");

const requiredPages = [
  "index.html",
  "propiedades_venta.html",
  "propiedades_alquiler.html",
];

for (const page of requiredPages) {
  assert(fs.existsSync(path.join(root, page)), `Existe ${page}`);
}

const context = {
  window: {},
  console,
  Intl,
};
vm.createContext(context);
vm.runInContext(read("assets/js/propiedades.js"), context);

const { venta, alquiler } = context.window.INMOBILIARIA_DATOS;
assert(venta.length >= 4, "El arreglo de venta contiene al menos 4 propiedades");
assert(alquiler.length >= 4, "El arreglo de alquiler contiene al menos 4 propiedades");

const expectedFields = [
  "nombre",
  "src",
  "descripcion",
  "ubicacion",
  "habitaciones",
  "costo",
  "smoke",
  "pets",
];

for (const [type, properties] of [["venta", venta], ["alquiler", alquiler]]) {
  for (const property of properties) {
    assert(
      expectedFields.every((field) => Object.hasOwn(property, field)),
      `La propiedad “${property.nombre}” de ${type} tiene todos los campos requeridos`
    );
    assert(typeof property.smoke === "boolean", `smoke es booleano en “${property.nombre}”`);
    assert(typeof property.pets === "boolean", `pets es booleano en “${property.nombre}”`);
  }
}

const containers = new Map();
context.document = {
  getElementById(id) {
    if (!containers.has(id)) {
      containers.set(id, {
        innerHTML: "",
        querySelectorAll() {
          return [];
        },
      });
    }
    return containers.get(id);
  },
};

vm.runInContext(read("assets/js/render-propiedades.js"), context);
const { renderizarPropiedades, crearEstados } = context.window.InmobiliariaUI;

renderizarPropiedades(venta, "inicio-venta", "venta", 3);
renderizarPropiedades(alquiler, "inicio-alquiler", "alquiler", 3);
assert(countCards(containers.get("inicio-venta").innerHTML) === 3, "El inicio limita la venta a 3 tarjetas");
assert(countCards(containers.get("inicio-alquiler").innerHTML) === 3, "El inicio limita el alquiler a 3 tarjetas");

renderizarPropiedades(venta, "todas-venta", "venta");
renderizarPropiedades(alquiler, "todas-alquiler", "alquiler");
assert(countCards(containers.get("todas-venta").innerHTML) === venta.length, "La página de venta puede renderizar todo el arreglo");
assert(countCards(containers.get("todas-alquiler").innerHTML) === alquiler.length, "La página de alquiler puede renderizar todo el arreglo");

const permitido = crearEstados({ smoke: true, pets: true });
const prohibido = crearEstados({ smoke: false, pets: false });
assert(permitido.includes("Se permite fumar") && permitido.includes("Mascotas permitidas"), "Los valores true muestran mensajes permitidos");
assert(prohibido.includes("No se permite fumar") && prohibido.includes("No se permiten mascotas"), "Los valores false muestran mensajes prohibidos");

const index = read("index.html");
assert(index.includes('href="propiedades_venta.html"'), "El inicio enlaza a todas las propiedades en venta");
assert(index.includes('href="propiedades_alquiler.html"'), "El inicio enlaza a todas las propiedades en alquiler");

const rendererSource = read("assets/js/render-propiedades.js");
assert(rendererSource.includes("for (const propiedad of propiedadesVisibles)"), "El renderizado recorre las propiedades con un ciclo");
assert(rendererSource.includes("contenedor.innerHTML = template"), "Las tarjetas se insertan mediante innerHTML");

console.log("\n🎉 Todos los requisitos automáticos se cumplen.\n");

