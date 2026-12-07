"""Genera las imágenes para compartir (og:image / twitter:image, 1200 x 630) de paseotextil.com.

Uso:  python scripts/imagenes-compartir.py
Cada imagen se guarda como opengraph-image.png + twitter-image.png (+ .alt.txt) dentro de la carpeta
de su ruta en src/app: Next.js las toma solo (convención de archivos de metadatos) y las pone en el
<head> de esa ruta y de las de abajo. Para sumar una página nueva, agregar una línea a PAGINAS.
"""
import math
import os
import shutil

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "app")
FUENTES = r"C:\Windows\Fonts"


def oklch(l, c, h):
    """oklch -> sRGB (0-255), los mismos colores que globals.css."""
    a, b = c * math.cos(math.radians(h)), c * math.sin(math.radians(h))
    l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s_ = (l - 0.0894841775 * a - 1.2914855480 * b) ** 3
    r = 4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_
    g = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_
    bl = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.7076147010 * s_

    def gam(x):
        x = max(0.0, min(1.0, x))
        return round(255 * (12.92 * x if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055))

    return gam(r), gam(g), gam(bl)


FONDO = oklch(0.97, 0.007, 75)
TINTA = oklch(0.18, 0.014, 50)
PRIMARIO = oklch(0.52, 0.1, 75)
ACENTO = oklch(0.9, 0.025, 72)
GRIS = oklch(0.45, 0.02, 60)

# (carpeta dentro de src/app, volanta, título, texto alternativo)
PAGINAS = [
    ("", "Plaza textil online", "Anuncios, informes y tendencias del rubro textil", "Paseo Textil: anuncios, informes y tendencias para talleres, marcas y proveedores textiles"),
    ("informes", "Informes del rubro textil", "Rankings y comparativas para talleres y marcas", "Informes de Paseo Textil: rankings y comparativas del rubro textil"),
    ("informes/software-cad-textil-2026", "Informe 2026 · CAD textil", "Los mejores programas de patronaje y moldería: 22 comparados", "Ranking 2026 de programas de patronaje y moldería digital"),
    ("informes/mejores-sitios-molderia-textil-2026", "Top 10 mundial 2026", "Los mejores sitios para comprar moldes de ropa industriales", "Top 10 mundial 2026 de sitios de moldería textil"),
    ("informes/ferias-ropa-mas-grandes-del-mundo-2026", "Top 10 mundial 2026", "Las ferias de ropa más grandes del mundo, por dinero", "Las 10 ferias y mercados de ropa más grandes del mundo en 2026"),
    ("informes/ferias-ropa-mas-grandes-de-america-2026", "Top 10 de América 2026", "Las ferias de ropa más grandes de América, por dinero", "Las 10 ferias y mercados de ropa más grandes de América en 2026"),
    ("informes/mejores-marcas-maquinas-de-coser-industriales-2026", "Top 10 mundial 2026", "Las mejores marcas de máquinas de coser industriales", "Top 10 de marcas de máquinas de coser industriales 2026: Juki, Jack, Brother y más"),
    ("informes/como-hacemos-los-informes", "Método de trabajo", "Cómo hacemos los informes de Paseo Textil", "Cómo se investigan, comprueban y actualizan los informes de Paseo Textil"),
    ("tendencias", "Tendencias", "Moda, telas y colores para el que fabrica ropa", "Tendencias de moda, telas y colores para talleres y marcas"),
    ("tendencias/tendencias-moda-telas-2027", "Tendencias 2027", "Las tendencias de moda, telas y colores de 2027", "Tendencias de moda, telas y colores 2027 para talleres y marcas"),
]


def partir(texto, fuente, ancho, dibujo):
    lineas, actual = [], ""
    for palabra in texto.split():
        prueba = (actual + " " + palabra).strip()
        if dibujo.textlength(prueba, font=fuente) <= ancho:
            actual = prueba
        else:
            lineas.append(actual)
            actual = palabra
    lineas.append(actual)
    return lineas


def armar(volanta, titulo):
    img = Image.new("RGB", (1200, 630), FONDO)
    d = ImageDraw.Draw(img)
    # tarjeta y franja
    d.rounded_rectangle((40, 40, 1160, 590), radius=36, fill=oklch(0.995, 0.004, 75), outline=ACENTO, width=3)
    d.rectangle((40, 520, 1160, 590), fill=PRIMARIO)
    d.rounded_rectangle((40, 520, 1160, 590), radius=36, fill=PRIMARIO)
    d.rectangle((40, 520, 1160, 556), fill=PRIMARIO)
    # logo
    d.ellipse((90, 90, 150, 150), fill=PRIMARIO)
    f_logo = ImageFont.truetype(os.path.join(FUENTES, "georgiab.ttf"), 26)
    d.text((120, 120), "PT", font=f_logo, fill=oklch(0.99, 0.006, 75), anchor="mm")
    d.text((168, 120), "paseo textil", font=ImageFont.truetype(os.path.join(FUENTES, "georgiab.ttf"), 34), fill=TINTA, anchor="lm")
    # volanta
    f_vol = ImageFont.truetype(os.path.join(FUENTES, "arialbd.ttf"), 26)
    d.text((92, 200), volanta.upper(), font=f_vol, fill=PRIMARIO)
    # título (se achica hasta entrar en 3 líneas)
    for tam in (66, 60, 54, 48):
        f_tit = ImageFont.truetype(os.path.join(FUENTES, "georgiab.ttf"), tam)
        lineas = partir(titulo, f_tit, 1010, d)
        if len(lineas) <= 3:
            break
    y = 248
    for linea in lineas:
        d.text((90, y), linea, font=f_tit, fill=TINTA)
        y += int(tam * 1.18)
    f_pie = ImageFont.truetype(os.path.join(FUENTES, "arialbd.ttf"), 28)
    d.text((92, 555), "paseotextil.com", font=f_pie, fill=oklch(0.99, 0.006, 75), anchor="lm")
    d.text((1108, 555), "Para talleres, marcas y proveedores", font=ImageFont.truetype(os.path.join(FUENTES, "arial.ttf"), 24), fill=oklch(0.99, 0.006, 75), anchor="rm")
    return img


# Logo cuadrado para el JSON-LD de Organization (public/logo.png).
logo = Image.new("RGB", (512, 512), FONDO)
dl = ImageDraw.Draw(logo)
dl.ellipse((56, 56, 456, 456), fill=PRIMARIO)
dl.text((256, 262), "PT", font=ImageFont.truetype(os.path.join(FUENTES, "georgiab.ttf"), 190), fill=oklch(0.99, 0.006, 75), anchor="mm")
logo.save(os.path.normpath(os.path.join(RAIZ, "..", "..", "public", "logo.png")), optimize=True)
print("ok logo")

for carpeta, volanta, titulo, alt in PAGINAS:
    destino = os.path.normpath(os.path.join(RAIZ, carpeta))
    if not os.path.isdir(destino):
        print("sin carpeta todavía, salteo:", carpeta)
        continue
    og = os.path.join(destino, "opengraph-image.png")
    armar(volanta, titulo).save(og, optimize=True)
    shutil.copyfile(og, os.path.join(destino, "twitter-image.png"))
    for nombre in ("opengraph-image.alt.txt", "twitter-image.alt.txt"):
        with open(os.path.join(destino, nombre), "w", encoding="utf-8") as f:
            f.write(alt)
    print("ok", carpeta or "(portada)")
