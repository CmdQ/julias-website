# Design: julia-salomon.de

The locked system. Read this first; all pages share it. Change it on purpose.

## System
- Genre: playful, on a professional grid
- Theme: brand. Yellow field, cream paper and dark brown ink come from the original site.
- Signature: Julia's portrait in a scalloped petal frame (`.petal`). Use it only for portraits of Julia.
- Hem: every yellow surface ends in a scalloped, crocheted edge (`.hem`). It is the only ornament.
- Posture: yellow field, cream bands, ink text. Raspberry is a signal for links, hover and focus, never a surface.

## Tokens
`src/styles/tokens.css` is the source of truth.

| Role | Token | Value |
| --- | --- | --- |
| Page | `--color-paper` | `oklch(98.2% 0.018 106)` |
| Band (original cream) | `--color-paper-2` | `oklch(93.71% 0.0722 106)` |
| Header, hero, footer (original yellow) | `--color-field` | `oklch(87.13% 0.1633 106.7)` |
| Text (original brown) | `--color-ink` | `oklch(33.82% 0.0147 84.6)` |
| Signal | `--color-accent` | `oklch(49% 0.185 4)` |
| Headings | `--font-display` | Caprasimo, weight 400 only |
| Text | `--font-body` | Figtree, weights 400 and 600 |

## Heroes
- `stage` and `flip`: text beside a petal portrait (Home, About, Contact)
- `showcase`: title above one full-width illustration that overlaps the hem (Future Project, Creative)
- `banner`: title and one line (Communication)

## Controls
- Primary: ink fill, pill radius, 52px high, raspberry on hover
- Links in text: 2px raspberry underline

## Images
- Never crop Julia's illustrations. Workshop photos may be cropped.
- Galleries use rows of equal height, so each picture keeps its ratio.

## Motion
- Still. Only colour changes on hover and a 1px press.
