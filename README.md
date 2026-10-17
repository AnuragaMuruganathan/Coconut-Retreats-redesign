# Coconut Retreats Lembongan

A Next.js rebuild of [coconutretreatslembongan.com](https://coconutretreatslembongan.com). It uses the original photography, palette and typefaces from the Canva site.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

| Route           | File                               |
| --------------- | ---------------------------------- |
| `/`             | `src/app/page.tsx`                 |
| `/retreats`     | `src/app/retreats/page.tsx`        |
| `/getting-here` | `src/app/getting-here/page.tsx`    |
| `/contact`      | `src/app/contact/page.tsx`         |

- **Copy, prices, packages, testimonials and links:** `src/content/site.ts`. Edit this file to update content.
- **Shared UI:**
  - `src/components/ui.tsx`: `Section`, `SectionTitle`, `Button`
  - `src/components/blocks.tsx`: hero, package cards, testimonials, CTA band
- **Theme tokens** (brown `#623e2a`, sand `#dfc9b7`, cream `#f4f1ed`, gold, navy): `src/app/globals.css`
- **Spacing:** every section uses the same `py-12 md:py-16` from `Section`. Don't add margins between sections.

## Fonts

The original typefaces are self-hosted from `src/fonts/` through `next/font/local` (`src/app/fonts.ts`):

| Font         | Used for             |
| ------------ | -------------------- |
| Catchy Mager | Display headings     |
| Coco Gothic  | Body and UI text     |
| Poppins      | Lists and quotes     |
| Brendon      | Location tag         |
| Gistesy      | Script in the logo   |

> **Licensing:** Catchy Mager, Coco Gothic, Gistesy and Brendon came with the Canva Pro design. Self-hosting them outside Canva may need a separate desktop/web licence from each foundry, so check before going live. Poppins is open source (OFL).

## Assets

- **Photos:** `public/images/`, taken from the live site at their highest available resolution.
- **Icons:** `public/icons/`, the original SVGs. They are recoloured with CSS masks through `MaskIcon`.
