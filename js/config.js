/* =====================================================
   DROPGREASE · CONFIGURACIÓN
   Aquí editas WhatsApp, redes, precios y productos.
   Las fotos se guardan en la carpeta img/productos/
   ===================================================== */
const LOGO = "img/logo.jpg";          // Logo de la marca (carpeta img)
const WHATSAPP = "573008724628";            // ← Tu número con código de país, sin + ni espacios
const INSTAGRAM = "https://instagram.com/drop.grease"; // ← Tu Instagram
const EMAIL = "dropgrease@gmail.com";         // ← Tu correo
const TALLAS = ["S","M","L","XL"];

/* ===== PRODUCTOS =====
   Para agregar uno nuevo copia un bloque y cambia los datos.
   cat: "clasicos" | "oversize" | "especiales"   tag: "nuevo" | "exclusivo" | "destacado" | ""
   imgs: rutas locales (frente, espalda, detalle). Si no existen se muestra un provisional. */
const PRODUCTOS = [
 {id:1,nombre:"DROP 001",cat:"clasicos",precio:129900,tag:"destacado",
  desc:"Una pieza que rompe lo convencional. Hoodie blanco con detalles gráficos en azul, diseñado para destacar y darle personalidad a cualquier outfit.",
  colores:[{n:"Blanco",h:"#fff"}],
  imgs:["img/productos/classic-frente.jpg","img/productos/classic-espalda.jpg","img/productos/classic-detalle.jpg"]},
 {id:2,nombre:"DROP 002",cat:"clasicos",precio:129900,tag:"",
  desc:"Un diseño que impone presencia. Hoodie de inspiración urbana, con gráficos que reflejan la esencia streetwear y detalles exclusivos que llevan el ADN de DROPGREASE.",
  colores:[{n:"Negro",h:"#111"}],
  imgs:["img/productos/capucha-frente.jpg","img/productos/capucha-espalda.jpg","img/productos/capucha-detalle.jpg"]},
 {id:3,nombre:"DROP 003",cat:"clasicos",precio:129900,tag:"nuevo",
  desc:"Actitud que no pasa desapercibida. Un hoodie diseñado para destacar, con esencia urbana y sello DROPGREASE de manga a manga en la parte trasera",
  colores:[{n:"Rojo",h:"#e10600"}],
  imgs:["img/productos/redalert-frente.jpg","img/productos/redalert-espalda.jpg","img/productos/redalert-detalle.jpg"]},
 {id:4,nombre:"VØRTEX",cat:"especiales",precio:159900,tag:"exclusivo",
  desc:"Un hoodie que rompe con lo convencional. Gráficos de alto impacto, estética dark y detalles inspirados en la cultura underground. Una pieza para quienes llevan la rebeldía como parte de su estilo.",
  colores:[{n:"Negro",h:"#111"}],
  imgs:["img/productos/underground-frente.jpg","img/productos/underground-espalda.jpg","img/productos/underground-detalle.jpg"]},
 {id:5,nombre:"VØRTEX EDITION WHITE",cat:"especiales",precio:159900,tag:"exclusivo",
  desc:"Una pieza que combina contraste y carácter. Hoodie en tono claro con gráficos oscuros de inspiración underground, diseñado para romper esquemas y darle fuerza a cualquier outfit. La esencia DROPGREASE en su máxima expresión.",
  colores:[{n:"Blanco",h:"#fff"}],
  imgs:["img/productos/ciudad-frente.jpg","img/productos/ciudad-espalda.jpg","img/productos/ciudad-detalle.jpg"]}
];
const CATEGORIAS = [["todos","Todos"],["clasicos","Buzos clásicos"],["especiales","Ediciones especiales"]];

