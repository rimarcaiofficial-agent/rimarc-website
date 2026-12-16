# RIMARC AI brand kit

These files match the logo in the website header exactly. Text is converted to outlines, so no font is needed.

The icon is the **friendly agent** (chosen 16 Dec 2026): a gradient bot head with two eyes under the brand arc and teal dot. It replaced the earlier "R + arc" icon. The wordmark logo is unchanged.

| File | Use it for |
|---|---|
| `rimarc-ai-logo.svg` / `.png` | Main logo, transparent background, for light backgrounds |
| `rimarc-ai-logo-white.svg` / `.png` | Transparent background, for dark backgrounds and photos |
| `rimarc-ai-logo-on-light.svg` / `.png` | Logo on a solid off-white background (tools that don't handle transparency) |
| `rimarc-ai-logo-on-dark.svg` / `.png` | Logo on solid navy |
| `rimarc-ai-icon.svg` / `.png` | Agent icon with rounded corners, on off-white |
| `rimarc-ai-icon-dark.svg` / `.png` | Icon on navy |
| `rimarc-ai-icon-square.svg` / `.png` | Full-square icon on navy: profile pictures (LinkedIn, WhatsApp, Instagram), app icons |
| `rimarc-ai-icon-maskable.svg` / `.png` | Android adaptive icon (artwork inside the safe zone) |
| `rimarc-ai-social-preview.png` | Link preview / banner, 1200 x 630 |

Use SVG wherever it's accepted (websites, Canva, Figma, print); it stays sharp at any size. Use PNG elsewhere.
Logos are 2000 px wide; icons are 1024 px.

Colours: ink `#0B0B0F`, navy `#0B1426`, off-white `#FDFCFC`; arc gradient `#FF7A1A` → `#F2367E` → `#8B5CF6` → `#14B8A6`.
Font: Inter (ExtraBold for the wordmark).

To rebuild the logos: `python3 scripts/brand/make_brand_svgs.py /tmp/svgs && node scripts/brand/render_brand_pngs.cjs /tmp/svgs brand-kit client/public && python3 -I scripts/brand/finish_icons.py /tmp/svgs client/public`. That older script still draws the R icon, so run the agent icon script afterwards: `python3 scripts/brand/make_agent_icon.py brand-kit`, then render its four SVGs to PNG and the site icons (favicon, apple-touch-icon, icon-192/512, maskable).
