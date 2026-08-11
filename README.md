# Desafío 4 - Inmobiliaria

Solución completa del desafío de Desafío Latam sobre arreglos, objetos, ciclos, condicionales y manipulación del DOM.

**Estudiante:** Jeanfranco Fernandez

## Funcionalidades

- Página principal con un máximo de 3 propiedades en venta y 3 en alquiler.
- Página independiente con todas las propiedades en venta.
- Página independiente con todas las propiedades en alquiler.
- Dos arreglos de 6 objetos cada uno.
- Tarjetas creadas dinámicamente con ciclos, interpolación y `innerHTML`.
- Mensajes, colores e iconos condicionales para las reglas de fumar y mascotas.
- Navegación entre las tres páginas.
- Diseño responsive para computador, tablet y teléfono.
- Imágenes con carga diferida y respaldo local si una imagen externa falla.
- Pruebas automáticas de los requisitos principales.

## Estructura

```text
inmobiliaria/
├── index.html
├── propiedades_venta.html
├── propiedades_alquiler.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   └── property-placeholder.svg
│   └── js/
│       ├── propiedades.js
│       ├── render-propiedades.js
│       ├── index.js
│       ├── propiedades-venta.js
│       └── propiedades-alquiler.js
├── tests/
│   └── requirements.test.js
├── package.json
└── README.md
```

## Cómo ejecutar

La opción recomendada es abrir la carpeta `inmobiliaria` en Visual Studio Code, instalar la extensión **Live Server** y presionar **Open with Live Server** sobre `index.html`.

También se puede abrir directamente `index.html` con el navegador, porque el proyecto no requiere instalación ni compilación.

## Cómo verificar el proyecto

Con Node.js instalado, abre una terminal dentro de la carpeta del proyecto y ejecuta:

```bash
npm test
```

Las pruebas comprueban la existencia de las tres páginas, la estructura y cantidad de propiedades, el límite de tres tarjetas en el inicio, el renderizado total y los mensajes condicionales.

## Relación con la pauta

1. Se incluyen `index.html`, `propiedades_venta.html` y `propiedades_alquiler.html`, conectadas a sus scripts.
2. `propiedades.js` contiene `propiedades_venta` y `propiedades_alquiler`, con 6 objetos válidos en cada arreglo.
3. `render-propiedades.js` utiliza un ciclo `for...of`, template literals e `innerHTML`.
4. La misma función usa condicionales `if/else` para cambiar mensaje, color e icono según `smoke` y `pets`.
5. `index.js` envía el límite `3`; los botones enlazan a las páginas que muestran todos los elementos.

## Tecnologías

- HTML5 semántico
- CSS3 (Grid, Flexbox y media queries)
- JavaScript ES6+
- Node.js únicamente para las pruebas, no para ejecutar el sitio
