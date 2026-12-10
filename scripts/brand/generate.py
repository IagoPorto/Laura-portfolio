"""Generate the logo, favicons and social cards for laurablancopereiro.com.

All text is converted to vector outlines from the site's own fonts (Fraunces + Karla),
so every icon and card looks identical everywhere, whatever fonts the viewer has.

Usage (from the repo root):

    npm run build                              # downloads the fonts into node_modules/.astro/fonts
    python3 -m venv .venv-brand
    .venv-brand/bin/pip install fonttools brotli uharfbuzz
    .venv-brand/bin/python scripts/brand/generate.py

It writes SVG sources to scripts/brand/out/ and then calls rasterize.mjs (sharp) to produce
the PNG/ICO files in public/. Edit CARDS below if the role or tagline changes.
"""

from __future__ import annotations

import glob
import io
import subprocess
from functools import lru_cache
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent / "out"
PUBLIC = ROOT / "public"

# Brand palette (same values as the CSS variables in src/layouts/Base.astro)
BG = "#fffdfa"
BG_ALT = "#faf3ec"
INK = "#2b211c"
MUTED = "#6f625a"
ACCENT = "#bc4a30"
ACCENT_DEEP = "#a3442f"
ACCENT_SOFT = "#f5e3d8"

MONOGRAM = "LB"
NAME = "Laura Blanco Pereiro"
DOMAIN = "laurablancopereiro.com"

CARDS = {
    "es": {
        "role": "Test Engineer · Desarrolladora Full Stack",
        "line": "Automatización de pruebas, ECUs de automoción y desarrollo web",
        "chips": ["Robot Framework", "Python", "CAN · LIN · Ethernet"],
        "place": "Vigo, España",
    },
    "en": {
        "role": "Test Engineer · Full Stack Developer",
        "line": "Test automation, automotive ECUs and web development",
        "chips": ["Robot Framework", "Python", "CAN · LIN · Ethernet"],
        "place": "Vigo, Spain",
    },
}


# ---------- fonts ----------

def find_font(family: str, subfamily: str) -> bytes:
    """Return the TTF bytes of a font cached by Astro's Fonts API (woff2 → ttf)."""
    for path in glob.glob(str(ROOT / "node_modules/.astro/fonts/*.woff2")):
        font = TTFont(path)
        if font["name"].getDebugName(1) == family and font["name"].getDebugName(2) == subfamily:
            font.flavor = None
            buf = io.BytesIO()
            font.save(buf)
            return buf.getvalue()
    raise SystemExit(f"{family} {subfamily} not found: run `npm run build` first")


FONTS = {
    "serif": find_font("Fraunces", "Regular"),
    "sans": find_font("Karla", "Regular"),
}


@lru_cache(maxsize=None)
def instance(kind: str, wght: int) -> TTFont:
    font = TTFont(io.BytesIO(FONTS[kind]))
    return instancer.instantiateVariableFont(font, {"wght": wght})


@lru_cache(maxsize=None)
def hb_font(kind: str, wght: int) -> tuple[hb.Font, int]:
    face = hb.Face(hb.Blob(FONTS[kind]))
    font = hb.Font(face)
    font.set_variations({"wght": wght})
    return font, face.upem


def text_path(text: str, kind: str, wght: int, size: float, x: float, y: float, anchor: str = "start"):
    """Shape `text` with HarfBuzz (kerning included) and return (svg_path_d, width).

    (x, y) is the baseline origin; anchor is start | middle | end.
    """
    font, upem = hb_font(kind, wght)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True, "liga": True})
    scale = size / upem
    width = sum(p.x_advance for p in buf.glyph_positions) * scale
    if anchor == "middle":
        x -= width / 2
    elif anchor == "end":
        x -= width

    tt = instance(kind, wght)
    glyph_set = tt.getGlyphSet()
    order = tt.getGlyphOrder()
    pen = SVGPathPen(glyph_set)
    cursor = 0.0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        gx = x + (cursor + pos.x_offset) * scale
        gy = y - pos.y_offset * scale
        glyph_set[order[info.codepoint]].draw(TransformPen(pen, (scale, 0, 0, -scale, gx, gy)))
        cursor += pos.x_advance
    return pen.getCommands(), width


def text_bbox(text: str, kind: str, wght: int, size: float) -> tuple[float, float, float]:
    """(width, ink_ascent, ink_descent, ink_left) of the shaped text, to centre the monogram optically."""
    from fontTools.pens.boundsPen import BoundsPen

    tt = instance(kind, wght)
    glyph_set = tt.getGlyphSet()
    font, upem = hb_font(kind, wght)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True})
    order = tt.getGlyphOrder()
    pen = BoundsPen(glyph_set)
    cursor = 0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        glyph_set[order[info.codepoint]].draw(TransformPen(pen, (1, 0, 0, 1, cursor + pos.x_offset, 0)))
        cursor += pos.x_advance
    x0, y0, x1, y1 = pen.bounds
    s = size / upem
    return (x1 - x0) * s, y1 * s, -y0 * s, x0 * s


# ---------- logo / icons ----------

def monogram(cx: float, cy: float, letter_height: float, fill: str) -> str:
    """'LB' in Fraunces 600, centred on its ink (not its metrics) at (cx, cy)."""
    # Size the type so the capitals are `letter_height` tall.
    probe = 1000
    _, asc, desc, left = text_bbox(MONOGRAM, "serif", 600, probe)
    size = probe * letter_height / (asc + desc)
    width, asc, desc, left = text_bbox(MONOGRAM, "serif", 600, size)
    x = cx - width / 2 - left
    y = cy + (asc - desc) / 2
    d, _ = text_path(MONOGRAM, "serif", 600, size, x, y)
    return f'<path fill="{fill}" d="{d}"/>'


GRADIENT = (
    '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
    f'<stop offset="0" stop-color="{ACCENT}"/><stop offset="1" stop-color="{ACCENT_DEEP}"/>'
    "</linearGradient>"
)


def icon_svg(size: int, radius: float, letters: float, transparent_corners: bool = True) -> str:
    """Square icon. radius=0 → full bleed (Apple / maskable). letters = cap height as share of size."""
    rect = f'<rect width="{size}" height="{size}" rx="{radius}" fill="url(#g)"/>'
    if not transparent_corners:
        rect = f'<rect width="{size}" height="{size}" fill="url(#g)"/>'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">'
        f"<defs>{GRADIENT}</defs>{rect}{monogram(size / 2, size / 2, size * letters, BG)}</svg>"
    )


# ---------- social card ----------

def chip(x: float, y: float, label: str, size: float = 22) -> tuple[str, float]:
    pad_x, h = 20, size * 1.9
    d, w = text_path(label, "sans", 600, size, x + pad_x, y + h / 2 + size * 0.35)
    total = w + pad_x * 2
    svg = (
        f'<rect x="{x:.1f}" y="{y:.1f}" width="{total:.1f}" height="{h:.1f}" rx="{h / 2:.1f}" fill="{ACCENT_SOFT}"/>'
        f'<path fill="{ACCENT_DEEP}" d="{d}"/>'
    )
    return svg, total


def card_svg(lang: str) -> str:
    c = CARDS[lang]
    W, H, M = 1200, 630, 88
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
        f'<defs>{GRADIENT}<filter id="blur" x="-50%" y="-50%" width="200%" height="200%">'
        '<feGaussianBlur stdDeviation="60"/></filter></defs>',
        f'<rect width="{W}" height="{H}" fill="{BG}"/>',
        # soft shapes, echoing the hero
        f'<circle cx="150" cy="90" r="230" fill="{ACCENT_SOFT}" filter="url(#blur)"/>',
        f'<circle cx="1110" cy="590" r="260" fill="#f8e3d6" filter="url(#blur)"/>',
        # accent rule on the left edge
        f'<rect x="0" y="0" width="14" height="{H}" fill="{ACCENT}"/>',
    ]

    # monogram tile
    tile = 104
    parts.append(f'<rect x="{M}" y="76" width="{tile}" height="{tile}" rx="28" fill="url(#g)"/>')
    parts.append(monogram(M + tile / 2, 76 + tile / 2, tile * 0.36, BG))

    # name (shrink if a longer name ever overflows)
    size = 92
    while True:
        d, w = text_path(NAME, "serif", 600, size, M, 316)
        if w <= W - 2 * M:
            break
        size -= 2
    parts.append(f'<path fill="{INK}" d="{d}"/>')

    # role
    d, _ = text_path(c["role"], "sans", 600, 34, M, 380)
    parts.append(f'<path fill="{ACCENT}" d="{d}"/>')

    # one-line summary
    d, _ = text_path(c["line"], "sans", 400, 28, M, 432)
    parts.append(f'<path fill="{MUTED}" d="{d}"/>')

    # tool chips
    x = M
    for label in c["chips"]:
        svg, w = chip(x, 470, label)
        parts.append(svg)
        x += w + 12

    # footer: domain + place
    parts.append(f'<rect x="{M}" y="560" width="{W - 2 * M}" height="1.5" fill="#ece1d8"/>')
    d, _ = text_path(DOMAIN, "sans", 600, 26, M, 600)
    parts.append(f'<path fill="{ACCENT_DEEP}" d="{d}"/>')
    d, _ = text_path(c["place"], "sans", 400, 26, W - M, 600, anchor="end")
    parts.append(f'<path fill="{MUTED}" d="{d}"/>')

    parts.append("</svg>")
    return "".join(parts)


def main() -> None:
    OUT.mkdir(exist_ok=True)
    files = {
        # favicon.svg is served as-is; the rest are rasterised by rasterize.mjs
        "favicon.svg": icon_svg(64, 14, 0.43),
        "icon-any.svg": icon_svg(512, 112, 0.34),
        "icon-full-bleed.svg": icon_svg(512, 0, 0.34, transparent_corners=False),
        "icon-maskable.svg": icon_svg(512, 0, 0.26, transparent_corners=False),
        "og-es.svg": card_svg("es"),
        "og-en.svg": card_svg("en"),
    }
    for name, svg in files.items():
        (OUT / name).write_text(svg)
    (PUBLIC / "favicon.svg").write_text(files["favicon.svg"])
    print("SVGs written to", OUT)
    subprocess.run(["node", str(Path(__file__).with_name("rasterize.mjs"))], check=True, cwd=ROOT)


if __name__ == "__main__":
    main()
