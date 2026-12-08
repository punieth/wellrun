# Wellrun (`aftershop-website`) — Design System & Anti-Slop Spec

A single-page visual contract for all future pages, sections, and components in this repository. Based on [docs/web-design-anti-slop-sources.md](docs/web-design-anti-slop-sources.md).

## 1. Brand Palette & Surface Ratios

- **Dominant ground (70%+):** Cloud White `#F5F7FC` (`bg-cloud`) and Pure Surface `#FFFFFF` (`bg-surface`), plus warm paper illustration bands (`#F2F2EA`, `#EFE7DC`).
- **Structural ink:** Dark Ink `#17212D` (`text-ink` / `bg-ink`) for primary headings, body text, and dark contrast sections; Muted Ink `#4A5568` (`text-ink-muted`) for secondary copy; Hairline `#D8E0F0` (`border-line`) for structural dividers.
- **Brand anchor:** Electric Blue `#174BE8` (`bg-brand` / `text-brand`, hover `#1038B5`) for the header, hero, and closing contact band.
- **Single selective accent:** Lime `#C9F36A` (`bg-lime`, hover `#B8E74F`) paired strictly with Dark Ink `#17212D` for primary CTAs and key highlights.
- **Banned hues:** Purple/indigo gradients, neon-on-dark-slate glows, beige + terracotta SaaS templates.

## 2. Typography

- **Families (max 2):**
  - Display (`--font-display`): `Plus Jakarta Sans Variable` (`font-weight: 700–800`, `letter-spacing: -0.025em` to `-0.03em`).
  - Body / UI (`--font-sans`): `DM Sans Variable` (`line-height: 1.6–1.7`).
- **Legibility floor:** Keep body and UI labels at `13px` (`0.8125rem`) or larger; avoid `11px` micro-labels and dense uppercase eyebrow clutter.
- **Banned defaults:** Do not introduce Inter, Geist, or Instrument Serif + italic-word hero clichés.

## 3. Layout Grammar & Surfaces

- **Geometry:** Crisp `4px` corners (`rounded-[4px]`) on buttons and panels; flat, high-contrast surfaces with `1px` structural borders (`border-line`) rather than heavy drop shadows.
- **Editorial structure over card soup:** Prefer hairline-divided rows (`border-t border-line`), asymmetric editorial grids, and bespoke isometric illustrations (`wellrun-1.jpeg`, `wellrun-2.jpeg`) over boxed card grids.
- **Interactive demos (Stageshow):** Keep demos crop-first, mapped to Wellrun tokens, with window chrome appearing at most once in a bento grid and distinct visual types across adjacent tiles.

## 4. Explicit Anti-Slop Ban List

- **No two-button heroes:** One clear primary CTA in the hero; let navigation and page rhythm handle secondary paths.
- **No tiny uppercase eyebrow kickers:** Let the section heading carry its own weight instead of stacking `text-xs uppercase tracking-widest` labels above every `h2`/`h3`.
- **No pill badges or pulsing status dots** on marketing copy (reserve status badges strictly for inside live UI demos).
- **No symmetric 3-card feature grids or 4-stat-card rows.**
- **No nested cards** (never put bordered cards inside another bordered card).
- **No glassmorphism, ambient glow buttons, or decorative gradients.**
- **No faceless SaaS jargon or fake metrics:** Write in plain English grounded in real Indian shop, clinic, salon, and warehouse workflows.

## 5. Verification Loop Before Shipping

1. Run `npm run check` and `npm run build` with zero errors.
2. Inspect rendered screenshots at desktop (`1440px`) and mobile (`390x844`) — never ship layout changes blind.
3. For animated Stageshow changes, verify full-sequence contact sheets and reduced-motion posters.
