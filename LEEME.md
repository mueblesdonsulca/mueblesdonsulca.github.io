# Página web MUEBLES DON SULCA — Guía sencilla

## ¿Qué archivo hace qué?

| Archivo o carpeta | Para qué sirve | ¿Se edita? |
|---|---|---|
| `datos.js` | Nombre, WhatsApp, dirección, mapa, horario, redes, textos | **Sí, este es el principal** |
| `fotos/` | Una carpeta por categoría + `carrusel` (fotos grandes de portada) | **Sí, aquí se suben las fotos** |
| `colores.css` | Colores de la página | Solo si quieres cambiar colores |
| `index.html` | Estructura. Arriba tiene el bloque "DATOS PARA GOOGLE Y REDES" | Solo si cambia el nombre o la dirección web |
| `logo-dsa.svg`, `favicon.svg`, `icono-*.png`, `imagen-compartir.jpg` | Logo DSA, ícono de la pestaña y del celular, imagen al compartir el enlace | No |
| `estilos.css`, `app.js`, `fuentes/` | Diseño, funcionamiento y letras | No |
| `fotos.js` | Lista de fotos (se genera sola) | No |
| `herramientas/`, `.github/` | Publicación automática | No |

---

## 1. Subir fotos (lo más común)

1. Entra a **github.com** e inicia sesión (también sirve la app **GitHub** del celular).
2. Abre el repositorio `mueblesdonsulca.github.io` → carpeta **fotos** → la categoría (ej. `mesas`).
3. Botón **Add file → Upload files**.
4. Arrastra las fotos (o elígelas del celular).
5. Abajo, botón verde **Commit changes**.
6. Espera **1 o 2 minutos** y recarga la página web. ¡Listo!

**Consejos**
- Las fotos se achican solas: súbelas tal cual salen del celular (también HEIC de iPhone).
- La foto que se llame `portada.jpg` será la que aparece en la tarjeta de esa categoría. Si no hay, se usa la primera.
- Las fotos de la portada grande (las que se deslizan) van en `fotos/carrusel`.
- **Borra las fotos de ejemplo** (`ejemplo-1.jpg`, `ejemplo-2.jpg`, …): ábrela → menú `…` → **Delete file** → **Commit changes**.
- Una foto dañada no rompe la página: simplemente no se muestra.

## 2. Crear una categoría nueva

1. Entra a `fotos` → **Add file → Upload files**.
2. Arrastra **la carpeta completa** con las fotos (ej. una carpeta llamada `reposteros`).
3. **Commit changes**. La categoría aparece sola al final del catálogo.
4. (Opcional) Para darle un nombre bonito u ordenarla, agrégala en `datos.js` en la parte `categorias`.

Usa nombres de carpeta en minúsculas, sin tildes ni espacios (usa guiones): `mesas-de-centro`.

## 3. Cambiar número, dirección, horario, textos

1. Abre `datos.js` → ícono del **lápiz** (Edit).
2. Cambia solo el texto **entre comillas**. No borres comillas ni comas.
3. **Commit changes**. En 1–2 minutos se actualiza.

Si algo sale mal, en la pestaña **Actions** aparece una ✗ roja. Para deshacer: abre el archivo → **History** → abre la versión anterior → copia su contenido y pégalo.

---

## Puesta en marcha (solo la primera vez)

1. **Cuenta u organización** en GitHub llamada `mueblesdonsulca` (plan Free).
2. **Repositorio público** llamado exactamente `mueblesdonsulca.github.io`, sin README.
3. **Subir los archivos**: en el repositorio vacío, clic en el enlace **uploading an existing file** → arrastra TODO el contenido de esta carpeta (los archivos y carpetas de adentro, no la carpeta contenedora) → **Commit changes**.
   - Revisa que se haya subido la carpeta `.github`. En Windows está oculta: en el Explorador activa **Vista → Mostrar → Elementos ocultos**.
   - Si no se subió: **Add file → Create new file**, escribe el nombre `.github/workflows/publicar.yml` y pega el contenido de ese archivo → **Commit changes**.
4. **Activar la publicación**: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. **Esperar**: pestaña **Actions** → cuando salga el ✓ verde, la web está en `https://mueblesdonsulca.github.io`.
   - Si salió ✗ porque Pages aún no estaba activado: entra al trabajo fallido → **Re-run all jobs**.
6. **Google**: registrar la web en **search.google.com/search-console** (propiedad tipo "Prefijo de URL").
7. **Google Maps**: en la ficha "casa sulca" usar **Reclamar este negocio** para cambiar el nombre a Muebles Don Sulca y agregar teléfono, horario y la dirección web.
8. **Facebook**: en la página, agregar el sitio web y usar `Logo_DSA_para_Facebook.png` como foto de perfil.

### Invitar a Don Donato (si usas organización)
Organización → **People → Invite member** → su usuario de GitHub → rol **Member**, y en el repositorio **Settings → Collaborators and teams** darle permiso **Write**.

### Dominio propio (opcional, de pago)
Comprar el dominio (ej. `mueblesdonsulca.com` o `.pe`) → **Settings → Pages → Custom domain** → configurar los DNS que indica GitHub → activar **Enforce HTTPS**. Luego cambiar la dirección en el bloque "DATOS PARA GOOGLE Y REDES" de `index.html`.

### Ver la página en tu PC
Doble clic en `index.html`. (Si agregas fotos en tu PC y quieres verlas, ejecuta `python herramientas/generar_fotos.py`.)

### Navegadores compatibles
Chrome, Safari (iPhone/iPad, iOS 12 o más), Samsung Internet, Firefox, Edge y Opera, en celulares desde 320 px de ancho, tablets y computadoras. Internet Explorer no es compatible.
