/* =====================================================================
   DATOS DE LA PÁGINA  —  ESTE ES EL ÚNICO ARCHIVO QUE NORMALMENTE SE EDITA
   =====================================================================

   CÓMO EDITAR SIN ROMPER NADA:
   1. Cambia SOLO el texto que está entre comillas "   ".
   2. NO borres las comillas, las comas del final ni los dos puntos.
   3. Si un dato no lo quieres mostrar, déjalo vacío así:  ""
      (la página lo oculta sola).
   4. Para escribir comillas dentro de un texto usa comillas simples ' '.
   5. Guarda el archivo; en 1 o 2 minutos la web se actualiza sola.

   Ejemplo correcto:      horario: "Lunes a sábado de 8 a.m. a 6 p.m.",
   Ejemplo INCORRECTO:    horario: Lunes a sábado        (faltan comillas y coma)

   OJO: el nombre que aparece en Google y al compartir el enlace por
   WhatsApp/Facebook está también al inicio de index.html (bloque
   "DATOS PARA GOOGLE Y REDES"). Si cambias el nombre, cámbialo ahí también.
   ===================================================================== */

window.DATOS = {

  /* ---------- NOMBRE ---------- */
  nombre: "Muebles Don Sulca",              // Nombre completo (pie de página, mensajes)

  /* ---------- TEXTO DEL LOGO (al lado del emblema DSA) ----------
     El emblema DSA es la imagen logo-dsa.svg; aquí solo van los textos. */
  logoArriba: "MUEBLES",                    // Línea pequeña de arriba
  logoNombre: "DON SULCA",                  // Línea grande
  logoAbajo: "DESDE 1995",                  // Línea pequeña de abajo

  tituloPestana: "Muebles Don Sulca | Muebles a medida en Villa María del Triunfo, Lima",

  /* ---------- WHATSAPP ----------
     Número con código de país, SIN +, SIN espacios. Perú = 51 */
  whatsapp: "51997236386",
  whatsappVisible: "+51 997 236 386",       // Cómo se muestra escrito en la página
  mensajeWhatsapp: "Hola Don Sulca, vi su página web y quisiera cotizar un mueble.",  // Mensaje que aparece ya escrito al abrir WhatsApp

  /* ---------- DIRECCIÓN Y MAPA ---------- */
  direccion: "Calle San Francisco Mz. J6 Lt. 24, Tablada de Lurín",
  distrito: "Villa María del Triunfo, Lima, Perú",
  // Lo que se busca en Google Maps para mostrar el mapa (código de ubicación o dirección)
  busquedaMapa: "R35H+47 Villa María del Triunfo, Lima, Perú",
  // Enlace del botón "Cómo llegar" (el enlace de "Compartir" de Google Maps)
  enlaceMapa: "https://share.google/JiX0RK5ckI6riGR70",

  horario: "",          // Ejemplo: "Lunes a sábado de 8:00 a.m. a 6:00 p.m."   (vacío = no se muestra)
  correo: "",           // Ejemplo: "mueblesdonsulca@gmail.com"                 (vacío = no se muestra)

  /* ---------- REDES SOCIALES ----------
     Pega el enlace completo. Vacío = no se muestra el ícono. */
  facebook: "https://www.facebook.com/MueblesDonSulca/",
  instagram: "",        // Ejemplo: "https://www.instagram.com/mueblesdonsulca"
  tiktok: "",           // Ejemplo: "https://www.tiktok.com/@mueblesdonsulca"

  /* ---------- DATOS DEL NEGOCIO (pie de página) ---------- */
  ruc: "10094067591",
  titular: "Donato Sulca Alarcón",
  anioInicio: 1995,     // Año en que empezó. Los "años de experiencia" se calculan solos. (número SIN comillas)

  /* ---------- PORTADA (texto al lado de las fotos que se deslizan) ---------- */
  portada: {
    titulo: "¿Quieres remodelar?",
    subtitulo: "No esperes más. Diseñamos, fabricamos y reparamos muebles a medida para tu hogar u oficina.",
    boton: "Cotiza por WhatsApp"
  },

  /* ---------- SECCIÓN "NOSOTROS" ----------
     Cada texto entre comillas es un párrafo. Puedes agregar o quitar párrafos. */
  nosotros: {
    titulo: "Tradición y oficio desde 1995",
    parrafos: [
      "En Muebles Don Sulca diseñamos, fabricamos y reparamos muebles a medida para tu hogar u oficina. Nos especializamos en muebles y acabados de interiores, y cuidamos cada detalle desde la primera medida hasta el acabado final.",
      "Trabajamos con materiales seleccionados y acabados a elección del cliente, para que cada mueble refleje tu estilo y te dure por muchos años. Cuéntanos tu idea y te asesoramos sin compromiso."
    ],
    // Tres puntos destacados (título corto + descripción)
    puntos: [
      { titulo: "Diseño a medida",          texto: "Cada mueble se adapta a tu espacio y a tu estilo." },
      { titulo: "Fabricación y reparación", texto: "Hacemos muebles nuevos y renovamos los que ya tienes." },
      { titulo: "Acabados a tu gusto",      texto: "Materiales y acabados según lo que tú elijas." }
    ]
  },

  /* ---------- CATEGORÍAS DEL CATÁLOGO ----------
     "carpeta" = nombre EXACTO de la carpeta dentro de fotos/
     "nombre"  = cómo se ve en la página
     El orden aquí es el orden en la página.
     Si creas una carpeta nueva en fotos/ y NO la agregas aquí,
     igual aparece al final con el nombre de la carpeta. */
  categorias: [
    { carpeta: "cocinas",                    nombre: "Cocinas" },
    { carpeta: "closets-y-roperos",          nombre: "Closets y roperos" },
    { carpeta: "puertas",                    nombre: "Puertas" },
    { carpeta: "mesas",                      nombre: "Mesas" },
    { carpeta: "sillas",                     nombre: "Sillas" },
    { carpeta: "camas",                      nombre: "Camas" },
    { carpeta: "escritorios",                nombre: "Escritorios" },
    { carpeta: "centros-de-entretenimiento", nombre: "Centros de entretenimiento" },
    { carpeta: "muebles-de-bano",            nombre: "Muebles de baño" }
  ],

  /* ---------- LIBRO DE RECLAMACIONES ----------
     true = se muestra el enlace en el pie de página  /  false = se oculta  (SIN comillas) */
  libroReclamaciones: true

};
