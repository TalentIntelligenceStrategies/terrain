# TIS | IP Strategy & Licensing · the site

The website for the IP unit, in English (the default) and 繁體中文. A proposal: five pages, not
yet published.

| Page | Address | What it says |
|---|---|---|
| Home | `/tis-ip/` | The three gaps, the three kinds of work, the five products, who it is for |
| Services | `services/` | IP strategy, Terrain Grading, Terrain Reports, Terrain Licensing: what you send, what you receive, who does it; and what the services do not do |
| TIS Terrain | `terrain/` | The five products and where each stands; brand, engine and analyst platform |
| Approach | `approach/` | Four stages, three rules, what is not promised |
| Contact | `contact/` | A form that writes an email to contact@tisglobalinc.com |

```
python3 -m http.server 8765 --bind 127.0.0.1     # from the repository root
open http://127.0.0.1:8765/tis-ip/
```

## The look

**The IP register on a light page.** A white ground and slate text on the corporate site's layout,
with deep slate `#2D3A43` (the LinkedIn kit's IP ground) for the hero and the bands, and the silver
edge on what leads: the product tiles and the closing tray. The background is the kit's landscape.
There is no hue. Innovue's blue appears only in Innovue's own mark.

The layout and script are shared with the Health site: [`../tis-site/README.md`](../tis-site/README.md).
`base/tokens.css` is this site's only authored colour and size.

## What it claims, and what it leaves out

It follows [`family/architecture.md`](../family/architecture.md): TIS Terrain is the brand, Innovue
is the engine, IPTECH is the analyst platform. It does not use the corporate site's framing of IP
for unmanned-vehicle makers; whether the IP unit leads with that or with this is open.

Left out on purpose:
- **Every Innovue figure** (record counts, clients, evaluation results, its rank). Adding one needs
  Innovue's confirmation first. `tools/publish-pages.py --check-sites` refuses the record count.
- **Pricing, bundle size and licence terms**, which differ between this repository and the TIS
  monorepo.
- **The security line** (ISO 27001, tenancy, SSO), which the answer bank does not clear.
- **FTO, infringement and invalidity reports**, which nothing current delivers.
- **The NACVA valuer credential**, which is unconfirmed.

Used and worth a second look before anything is public:
- The four stages on Approach (diagnose, define, build, hand over) come from the internal IP Ascent
  design, without its name.
- *Our retainer does not depend on how much you file* is the corporate site's line.
- Terrain Portfolio is shown as *To be confirmed*.
- The Chinese is not a native reader's.
- The contact form has no server; it opens the visitor's own email program.
