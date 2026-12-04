"""
GENERADOR DE LA LISTA DE FOTOS  —  lo ejecuta GitHub automáticamente.
No es necesario usarlo a mano.

Qué hace:
  1. Recorre las carpetas dentro de  fotos/  (cada carpeta = una categoría;
     la carpeta "carrusel" son las fotos grandes de la portada).
  2. Escribe  fotos.js  con la lista de fotos que usa la página.
  3. Con --redimensionar (en GitHub): achica las fotos (grande 1600 px y
     miniatura 600 px), corrige fotos giradas del celular, convierte HEIC
     del iPhone a JPG, y arma la carpeta lista para publicar (--salida).
     Una foto dañada o en formato raro se OMITE y no rompe la página.

Uso local opcional (solo para ver fotos nuevas en tu PC, sin achicarlas):
    python herramientas/generar_fotos.py
"""
import argparse
import json
import shutil
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
EXT_WEB = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
EXT_TODAS = EXT_WEB | {".heic", ".heif"}
NO_PUBLICAR = {".git", ".github", "herramientas", "_site", "fotos", "LEEME.md", "fotos.js"}
GRANDE, MINI = 1600, 600


def fotos_de(carpeta: Path, extensiones):
    archivos = [p for p in carpeta.iterdir()
                if p.is_file() and not p.name.startswith(".") and p.suffix.lower() in extensiones]
    # "portada.jpg" (si existe) va primero; el resto en orden alfabético
    return sorted(archivos, key=lambda p: (p.stem.lower() != "portada", p.name.lower()))


def procesar(origen: Path, destino_g: Path, destino_m: Path):
    from PIL import Image, ImageOps
    try:
        with Image.open(origen) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            g = im.copy(); g.thumbnail((GRANDE, GRANDE))
            g.save(destino_g, "JPEG", quality=82, optimize=True, progressive=True)
            m = im.copy(); m.thumbnail((MINI, MINI))
            m.save(destino_m, "JPEG", quality=78, optimize=True, progressive=True)
        return True
    except Exception as e:  # foto dañada o formato no soportado
        print(f"  AVISO: se omite {origen.name} ({e})")
        return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--redimensionar", action="store_true", help="achicar fotos (modo GitHub)")
    ap.add_argument("--salida", default="", help="carpeta donde armar la web lista para publicar")
    a = ap.parse_args()

    fotos_dir = RAIZ / "fotos"
    salida = Path(a.salida).resolve() if a.salida else None
    if a.redimensionar and not salida:
        sys.exit("--redimensionar necesita --salida")

    if a.redimensionar:
        try:
            import pillow_heif
            pillow_heif.register_heif_opener()
        except ImportError:
            print("pillow-heif no instalado: las fotos HEIC se omitirán")
        if salida.exists():
            shutil.rmtree(salida)
        salida.mkdir(parents=True)
        for item in RAIZ.iterdir():  # copia los archivos de la web
            if item.name in NO_PUBLICAR or item.resolve() == salida:
                continue
            if item.is_dir():
                shutil.copytree(item, salida / item.name)
            else:
                shutil.copy2(item, salida / item.name)

    datos = {"carrusel": [], "categorias": {}}
    if fotos_dir.exists():
        for carpeta in sorted(p for p in fotos_dir.iterdir() if p.is_dir() and not p.name.startswith(".")):
            lista = []
            for foto in fotos_de(carpeta, EXT_TODAS if a.redimensionar else EXT_WEB):
                if a.redimensionar:
                    nombre = foto.stem + ".jpg"
                    dg = salida / "fotos" / carpeta.name / nombre
                    dm = salida / "fotos" / carpeta.name / "mini" / nombre
                    dm.parent.mkdir(parents=True, exist_ok=True)
                    if not procesar(foto, dg, dm):
                        continue
                    g = f"fotos/{carpeta.name}/{nombre}"
                    m = f"fotos/{carpeta.name}/mini/{nombre}"
                else:
                    g = m = f"fotos/{carpeta.name}/{foto.name}"
                lista.append({"g": g, "m": m})
            print(f"{carpeta.name}: {len(lista)} fotos")
            if carpeta.name.lower() == "carrusel":
                datos["carrusel"] = lista
            elif lista:
                datos["categorias"][carpeta.name] = lista
            else:
                datos["categorias"][carpeta.name] = []

    contenido = ("/* ARCHIVO AUTOMÁTICO: lo genera herramientas/generar_fotos.py. NO EDITAR. */\n"
                 "window.FOTOS = " + json.dumps(datos, ensure_ascii=False, indent=1) + ";\n")
    destino_js = (salida if salida else RAIZ) / "fotos.js"
    destino_js.write_text(contenido, encoding="utf-8")
    print(f"Lista escrita en {destino_js}")


if __name__ == "__main__":
    main()
