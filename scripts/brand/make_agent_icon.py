"""RIMARC AI icon: the "friendly agent" mark (bot head under the brand arc), chosen 16 Dec 2026.
Writes the icon SVGs into the folder given (default brand-kit/)."""
import sys, pathlib
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "brand-kit")
NAVY, OFF = "#0B1426", "#FDFCFC"
DEFS = """<defs>
<linearGradient id="arc" gradientUnits="userSpaceOnUse" x1="280" y1="0" x2="744" y2="0"><stop offset="0" stop-color="#FF7A1A"/><stop offset="0.35" stop-color="#F2367E"/><stop offset="0.68" stop-color="#8B5CF6"/><stop offset="1" stop-color="#14B8A6"/></linearGradient>
<linearGradient id="head" gradientUnits="userSpaceOnUse" x1="232" y1="400" x2="792" y2="820"><stop offset="0" stop-color="#FF7A1A"/><stop offset="0.4" stop-color="#F2367E"/><stop offset="0.75" stop-color="#8B5CF6"/><stop offset="1" stop-color="#14B8A6"/></linearGradient>
</defs>"""

def mark(visor):
    # Halo arc with the teal dot, then the head, the visor and two eyes. Centred in a 1024 box.
    return f"""<g transform="translate(0 -28)">
<path d="M 300 316 A 300 250 0 0 1 724 316" fill="none" stroke="url(#arc)" stroke-width="40" stroke-linecap="round"/>
<circle cx="724" cy="316" r="38" fill="#14B8A6"/>
<rect x="232" y="410" width="560" height="420" rx="160" fill="url(#head)"/>
<rect x="300" y="490" width="424" height="244" rx="116" fill="{visor}"/>
<circle cx="420" cy="612" r="46" fill="#FFFFFF"/><circle cx="604" cy="612" r="46" fill="#FFFFFF"/>
</g>"""

def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">\n<title>RIMARC AI icon</title>\n{DEFS}\n{body}\n</svg>\n'

files = {
    # Rounded icon on off-white (light backgrounds).
    "rimarc-ai-icon.svg": svg(f'<rect width="1024" height="1024" rx="224" fill="{OFF}"/>\n' + mark(NAVY)),
    # Rounded icon on navy.
    "rimarc-ai-icon-dark.svg": svg(f'<rect width="1024" height="1024" rx="224" fill="{NAVY}"/>\n' + mark(NAVY)),
    # Full square on navy: profile pictures (LinkedIn, WhatsApp, Instagram) and app icons.
    "rimarc-ai-icon-square.svg": svg(f'<rect width="1024" height="1024" fill="{NAVY}"/>\n' + mark(NAVY)),
    # Android adaptive icon: artwork kept inside the central safe zone.
    "rimarc-ai-icon-maskable.svg": svg(f'<rect width="1024" height="1024" fill="{NAVY}"/>\n<g transform="translate(512 512) scale(0.72) translate(-512 -512)">' + mark(NAVY) + "</g>"),
}
out.mkdir(parents=True, exist_ok=True)
for name, text in files.items():
    (out / name).write_text(text)
print("wrote", ", ".join(files))
