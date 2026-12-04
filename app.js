/* =====================================================================
   FUNCIONAMIENTO DE LA PÁGINA — NO ES NECESARIO EDITAR ESTE ARCHIVO.
   Lee los textos de datos.js y la lista de fotos de fotos.js
   (fotos.js lo genera GitHub automáticamente al subir fotos).
   Escrito en JavaScript clásico para que funcione también en
   celulares y navegadores antiguos.
   ===================================================================== */
(function () {
  "use strict";

  var D = window.DATOS || {};
  var F = window.FOTOS || { carrusel: [], categorias: {} };
  F.carrusel = F.carrusel || [];
  F.categorias = F.categorias || {};
  var raiz = document.documentElement;

  /* ---------- utilidades ---------- */
  function $(sel, base) { return (base || document).querySelector(sel); }
  function $$(sel, base) { return Array.prototype.slice.call((base || document).querySelectorAll(sel)); }
  function valor(ruta) {               // lee "portada.titulo" de DATOS
    return ruta.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, D);
  }
  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function nombreBonito(carpeta) {     // "mesas-de-centro" -> "Mesas de centro"
    var t = carpeta.replace(/[-_]+/g, " ").replace(/^\s+|\s+$/g, "");
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function linkWhatsapp(mensaje) {
    var num = String(D.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(mensaje || D.mensajeWhatsapp || "");
  }
  function bloquear(si) {              // evita que la página de fondo se mueva con las ventanas abiertas
    if (si) raiz.classList.add("bloqueado"); else raiz.classList.remove("bloqueado");
  }
  var menosMovimiento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- textos generales ---------- */
  if (D.tituloPestana) document.title = D.tituloPestana;

  $$("[data-dato]").forEach(function (el) {
    var v = valor(el.getAttribute("data-dato"));
    if (v != null && v !== "") el.textContent = v;
  });
  $$(".js-opcional").forEach(function (el) {   // oculta lo que está vacío en datos.js
    var v = valor(el.getAttribute("data-si"));
    if (v === "" || v == null || v === false) el.hidden = true;
  });
  $$(".js-whatsapp").forEach(function (a) { a.href = linkWhatsapp(); });
  $$(".js-correo").forEach(function (a) { a.href = "mailto:" + (D.correo || ""); });
  $$(".js-mapa").forEach(function (a) { a.href = D.enlaceMapa || "#"; });
  $(".js-anio").textContent = new Date().getFullYear();

  /* ---------- menú en celular ---------- */
  var menuBtn = $(".menu-boton"), menu = $(".menu");
  function cerrarMenu() { menu.classList.remove("abierto"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Abrir menú"); }
  menuBtn.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    menuBtn.setAttribute("aria-expanded", abierto ? "true" : "false");
    menuBtn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });
  $$(".menu a").forEach(function (a) { a.addEventListener("click", cerrarMenu); });

  /* ---------- categorías: orden de datos.js + carpetas nuevas ---------- */
  var categorias = (D.categorias || []).map(function (c) {
    return { carpeta: c.carpeta, nombre: c.nombre || nombreBonito(c.carpeta) };
  });
  Object.keys(F.categorias).forEach(function (carpeta) {
    var existe = categorias.some(function (c) { return c.carpeta === carpeta; });
    if (!existe) categorias.push({ carpeta: carpeta, nombre: nombreBonito(carpeta) });
  });
  function fotosDe(carpeta) { return F.categorias[carpeta] || []; }

  /* ---------- carrusel de portada ---------- */
  var slides = F.carrusel.slice();
  if (!slides.length) {   // si la carpeta carrusel está vacía, usa la 1ra foto de cada categoría
    categorias.forEach(function (c) { if (fotosDe(c.carpeta)[0]) slides.push(fotosDe(c.carpeta)[0]); });
  }
  var cont = $(".carrusel__fotos"), actual = 0, timer = null, pausado = false;   // false = las fotos pasan solas al abrir la página
  slides.forEach(function (f, i) {
    var img = crear("img");
    img.src = f.g;
    img.alt = "Trabajo realizado por " + (D.nombre || "nosotros") + " " + (i + 1);
    img.setAttribute("decoding", "async");
    if (i === 0) img.className = "activa";
    cont.appendChild(img);
  });
  var imgs = $$("img", cont);
  function mostrar(n) {
    if (!imgs.length) return;
    imgs[actual].classList.remove("activa");
    actual = (n + imgs.length) % imgs.length;
    imgs[actual].classList.add("activa");
  }
  function iniciar() {
    clearInterval(timer);
    if (!pausado && imgs.length > 1) timer = setInterval(function () { if (!document.hidden) mostrar(actual + 1); }, 5000);
  }
  var bPausa = $(".c-pausa");
  function pintarPausa() {
    bPausa.innerHTML = pausado ? "&#9654;" : "&#10074;&#10074;";
    bPausa.setAttribute("aria-label", pausado ? "Reanudar" : "Pausar");
  }
  $(".c-sig").addEventListener("click", function () { mostrar(actual + 1); iniciar(); });
  $(".c-ant").addEventListener("click", function () { mostrar(actual - 1); iniciar(); });
  bPausa.addEventListener("click", function () { pausado = !pausado; pintarPausa(); iniciar(); });
  deslizar($(".carrusel"), function (dir) { mostrar(actual + dir); iniciar(); });
  if (imgs.length < 2) $(".carrusel__controles").hidden = true;
  pintarPausa();
  iniciar();

  /* deslizar con el dedo (celulares) */
  function deslizar(el, alDeslizar) {
    var x0 = null, y0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) alDeslizar(dx < 0 ? 1 : -1);
      x0 = y0 = null;
    });
  }

  /* ---------- catálogo ---------- */
  var catalogo = $(".catalogo");
  categorias.forEach(function (c) {
    var fotos = fotosDe(c.carpeta);
    var t = crear("button", "tarjeta");
    t.type = "button";
    t.setAttribute("aria-label", "Ver " + c.nombre);
    t.appendChild(crear("span", "tarjeta__nombre", c.nombre));
    var caja = crear("span", "tarjeta__foto");
    if (fotos.length) {
      var img = crear("img"); img.src = fotos[0].m; img.alt = c.nombre;
      img.setAttribute("loading", "lazy"); img.setAttribute("decoding", "async");
      caja.appendChild(img);
      caja.appendChild(crear("span", "tarjeta__cantidad", fotos.length + (fotos.length === 1 ? " foto" : " fotos")));
    } else {
      caja.appendChild(crear("span", "tarjeta__vacia", "Próximamente"));
    }
    t.appendChild(caja);
    t.addEventListener("click", function () { location.hash = "categoria/" + c.carpeta; });
    catalogo.appendChild(t);
  });

  /* ---------- nosotros ---------- */
  var anios = new Date().getFullYear() - Number(D.anioInicio || new Date().getFullYear());
  if (anios > 0) $(".nosotros__numero").textContent = "+" + anios;
  else $(".nosotros__anios").hidden = true;
  var nos = D.nosotros || {};
  (nos.parrafos || []).forEach(function (p) { $(".nosotros__parrafos").appendChild(crear("p", "", p)); });
  (nos.puntos || []).forEach(function (p) {
    var d = crear("div", "punto");
    d.appendChild(crear("h3", "", p.titulo));
    d.appendChild(crear("p", "", p.texto));
    $(".puntos").appendChild(d);
  });

  /* ---------- mapa ---------- */
  if (D.busquedaMapa) {
    $(".contacto__mapa iframe").src = "https://maps.google.com/maps?q=" + encodeURIComponent(D.busquedaMapa) + "&z=16&output=embed";
  }

  /* ---------- redes sociales ---------- */
  var iconos = {
    facebook: '<path d="M14 9h3V5h-3c-2.8 0-4 1.8-4 4.3V11H7v4h3v9h4v-9h3l1-4h-4V9.5c0-.3.2-.5.5-.5z"/>',
    instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm6-7.9a1.1 1.1 0 1 1-1.1-1.1A1.1 1.1 0 0 1 18 7.1zM21 7a5.4 5.4 0 0 0-1.5-3.8A5.4 5.4 0 0 0 15.7 2C14.2 2 9.8 2 8.3 2a5.4 5.4 0 0 0-3.8 1.5A5.4 5.4 0 0 0 3 7.3C3 8.8 3 15.2 3 16.7a5.4 5.4 0 0 0 1.5 3.8A5.4 5.4 0 0 0 8.3 22h7.4a5.4 5.4 0 0 0 3.8-1.5 5.4 5.4 0 0 0 1.5-3.8C21 15.2 21 8.8 21 7.3zm-2 11.2a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4A3 3 0 0 1 5 18.2c-.5-1.2-.4-4-.4-5.2S4.5 8.9 5 7.7A3 3 0 0 1 6.7 6c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 7.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.2z"/>',
    tiktok: '<path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.8a5.7 5.7 0 1 0 4.9 5.6V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/>'
  };
  var hayRedes = false;
  ["facebook", "instagram", "tiktok"].forEach(function (red) {
    if (!D[red]) return;
    hayRedes = true;
    var a = crear("a"); a.href = D[red]; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", red);
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + iconos[red] + "</svg>";
    $(".redes").appendChild(a);
  });
  if (!hayRedes) $(".js-redes-titulo").hidden = true;

  /* ---------- galería por categoría (se abre con #categoria/nombre) ---------- */
  var galeria = $(".galeria"), lista = [];
  function abrirGaleria(carpeta) {
    var cat = categorias.filter(function (c) { return c.carpeta === carpeta; })[0];
    if (!cat) { cerrarGaleria(); return; }
    lista = fotosDe(carpeta);
    $(".galeria__titulo").textContent = cat.nombre;
    var grid = $(".galeria__grid");
    grid.innerHTML = "";
    if (!lista.length) grid.appendChild(crear("p", "galeria__vacia", "Pronto subiremos fotos de esta categoría."));
    lista.forEach(function (f, i) {
      var b = crear("button"); b.type = "button"; b.setAttribute("aria-label", "Ver foto " + (i + 1) + " en grande");
      var img = crear("img"); img.src = f.m; img.alt = cat.nombre + " " + (i + 1);
      img.setAttribute("loading", "lazy"); img.setAttribute("decoding", "async");
      b.appendChild(img);
      b.addEventListener("click", function () { abrirVisor(i); });
      grid.appendChild(b);
    });
    $(".js-whatsapp-cat").href = linkWhatsapp("Hola Don Sulca, vi su página web y quisiera cotizar: " + cat.nombre + ".");
    galeria.hidden = false;
    galeria.scrollTop = 0;
    bloquear(true);
    $(".galeria__volver").focus();
  }
  function cerrarGaleria() { galeria.hidden = true; visor.hidden = true; bloquear(!modal.hidden); }
  function revisarHash() {
    var m = location.hash.match(/^#categoria\/(.+)$/);
    if (m) abrirGaleria(decodeURIComponent(m[1])); else cerrarGaleria();
  }
  $(".galeria__volver").addEventListener("click", function () {
    if (window.history && history.replaceState) history.replaceState(null, document.title, location.pathname + location.search + "#catalogo");
    cerrarGaleria();
    $("#catalogo").scrollIntoView();
  });

  /* ---------- visor de foto en grande ---------- */
  var visor = $(".visor"), vImg = $("img", visor), vIdx = 0;
  function abrirVisor(i) { vIdx = i; pintarVisor(); visor.hidden = false; }
  function pintarVisor() {
    if (!lista.length) return;
    vIdx = (vIdx + lista.length) % lista.length;
    vImg.src = lista[vIdx].g;
    vImg.alt = $(".galeria__titulo").textContent + " " + (vIdx + 1);
    $(".visor__contador").textContent = (vIdx + 1) + " / " + lista.length;
  }
  $(".visor__cerrar").addEventListener("click", function () { visor.hidden = true; });
  $(".visor__sig").addEventListener("click", function () { vIdx++; pintarVisor(); });
  $(".visor__ant").addEventListener("click", function () { vIdx--; pintarVisor(); });
  visor.addEventListener("click", function (e) { if (e.target === visor) visor.hidden = true; });
  deslizar(visor, function (dir) { vIdx += dir; pintarVisor(); });

  /* ---------- libro de reclamaciones (se envía por WhatsApp) ---------- */
  var modal = $(".modal"), form = $(".reclamo");
  function cerrarModal() { modal.hidden = true; bloquear(!galeria.hidden); }
  $$(".js-reclamo").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); modal.hidden = false; bloquear(true); });
  });
  $(".modal__cerrar").addEventListener("click", cerrarModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) cerrarModal(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    function campo(n) { return (form.elements[n] && form.elements[n].value) || ""; }
    var texto = "*LIBRO DE RECLAMACIONES - " + (D.nombre || "") + "*\n" +
      "RUC: " + (D.ruc || "") + "\n" +
      "Fecha: " + new Date().toLocaleString("es-PE") + "\n" +
      "Nombre: " + campo("nombre") + "\n" +
      "Documento: " + campo("documento") + "\n" +
      "Contacto: " + campo("contacto") + "\n" +
      "Tipo: " + campo("tipo") + "\n" +
      "Detalle: " + campo("detalle") + "\n" +
      "Pedido: " + (campo("pedido") || "-");
    var url = linkWhatsapp(texto);
    var ventana = window.open(url, "_blank");
    if (!ventana) location.href = url;       // si el navegador bloquea ventanas nuevas
    cerrarModal();
    form.reset();
  });

  /* ---------- teclado (computadoras) ---------- */
  document.addEventListener("keydown", function (e) {
    var k = e.key || e.keyCode;
    if (!visor.hidden) {
      if (k === "ArrowRight" || k === 39) { vIdx++; pintarVisor(); }
      if (k === "ArrowLeft" || k === 37) { vIdx--; pintarVisor(); }
      if (k === "Escape" || k === 27) visor.hidden = true;
    } else if (!modal.hidden && (k === "Escape" || k === 27)) {
      cerrarModal();
    } else if (!galeria.hidden && (k === "Escape" || k === 27)) {
      $(".galeria__volver").click();
    }
  });

  window.addEventListener("hashchange", revisarHash);
  revisarHash();
})();
