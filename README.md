# Umu Medical — Medical Education Landing Page

A clean, warm, and professional medical education landing page for **Umu Medical**:
Medical Learning Videos, Bimbingan KTI / Skripsi, and Revisi Format & Bahasa Inggris.

Built for Indonesian medical students and clinicians — Preklinik, KOAS, Dokter Umum,
and PPDS — with a mobile-first, conversion-focused design.

## Tech

- Vanilla **HTML / CSS / JavaScript** (no build step)
- **GSAP** core + ScrollTrigger + ScrollToPlugin + SplitText (via CDN)
- **RemixIcon** icon set (via CDN)
- Plus Jakarta Sans (Google Fonts)

## Structure

```
umu/
├── index.html        # All sections, semantic & accessible markup
├── css/styles.css    # Design system, layout, mobile-first responsive
├── js/main.js        # GSAP animations, drawer, FAQ, counters, smooth scroll
└── assets/favicon.svg
```

## Design system

| Token | Hex | Usage |
|-------|-----|-------|
| Mint Cream | `#f1fffa` | Primary background |
| Tea Green | `#ccfccb` | Secondary background, cards |
| Celadon | `#96e6b3` | Accent, CTA, active states |
| Fern | `#568259` | Success, icon accents, highlights |
| Iron Grey | `#464e47` | Typography, nav, footer |

Rounded corners (12–24px), soft elevation, generous whitespace, large type hierarchy.

## Sections

Hero · About · Services Overview · Bimbingan KTI Full Course · Revisi & Naskah Publikasi ·
Learning Videos · Free Trial (Rheumatoid Arthritis) · Benefits · Pricing · Quotes ·
Contact / WhatsApp CTA · FAQ · Footer.

## Animations (GSAP)

- SplitText hero entrance, scroll-reveal via `ScrollTrigger.batch()`
- Image parallax (transform-only), KTI scrubbed timeline line-draw
- Animated stat counters, CTA pulse, floating elements, animated mobile drawer
- Smooth anchor scrolling with sticky-nav offset (ScrollToPlugin)
- Fully respects `prefers-reduced-motion` via `gsap.matchMedia()`

## Run locally

No build needed. Open `index.html` directly, or serve:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Contact

- WhatsApp: +62 898-3678-401
- Learning Videos: https://bit.ly/umumedvid
