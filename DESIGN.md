# DESIGN.md: Rise at Seven

## Source
- URL: https://riseatseven.com/
- Capture date: 2026-11-27
- Evidence: Firecrawl `branding`, `images`, `markdown`, `links`, `rawHtml`, full-page screenshot, and production CSS (`index-KZaBqOZr.css`)

## Reference Screenshot
![Full-page screenshot of Rise at Seven](./.firecrawl/riseatseven-screenshot.png)

Use this screenshot as the visual source of truth for layout, hierarchy, density, and feel. Tokens below describe the same page in machine-readable form.

## Design Summary
Rise at Seven uses a high-contrast, editorial Swiss-modernist agency aesthetic built on a warm stone canvas (`#efeeec`), deep near-black rounded containers (`#111212`), crisp white pill controls, and a signature electric mint accent (`#b2f6e3`). Giant tight-tracked display headlines (`Saans`, `-0.035em`) embed inline rounded square campaign photographs directly inside headings, paired with kinetic marquees, circular clip-path color reveals, floating custom cursors, and sticky scroll-driven card stacks.

## Design Tokens

### Colors
- Canvas / Page Background (`grey-100`): `#efeeec`
- Surface Light (`white`): `#ffffff`
- Surface Subtle (`grey-50`): `#f7f7f7`
- Divider / Border (`grey-200`): `#bebebe`
- Muted Text (`grey-300`): `#6a6a6a`
- Dark Input Surface (`grey-400`): `#282828`
- Dark Card / Hero / Footer (`grey-900`): `#111212`
- Pure Black (`black`): `#000000`
- Signature Accent (`mint`): `#b2f6e3`
- Case Study Accents: `#cb7b3a` (SIXT / eSIM), `#fdd8c4` (Dojo), `#d8c4fd` (Magnet Trade), `#3a8ccb` (JD Sports), `#d2b59d` (Parkdean Easter), `#39b0bd` (Pooky), `#d29dd0` (Parkdean Social), `#fecacc` (Revolution Beauty / PLT), `#60dcfb` (Lloyds Pharmacy)

### Typography
- Primary & Display Font: `Saans` (Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700), fallback `ui-sans-serif, system-ui, sans-serif`
- Display Tracking: `-0.035em` (`tracking-tight`), Button Tracking: `-0.025em` (`tracking-tightish`)
- Scale: Hero H1 `60px`–`120px` (`leading-[0.9]`), Marquee `text-7xl`–`13.75rem`, Section H2 `48px`–`100px`, Body `14px`–`16px`

### Spacing And Layout
- Outer frame inset: `p-2` (`8px`) for rounded hero & footer containers; `px-4 md:px-7` for interior sections
- Border Radius: `rounded-3xl` (`24px`) for hero, featured work, cards, mega-menus, footer; `rounded-2xl` (`16px`) for announcement bar & media cards; `rounded-full` for pill buttons & tags
- Signature Motion Easing: `cubic-bezier(0.135, 0.9, 0.15, 1)` (`duration: 0.6s`)

## Components
- **Morphing Rolling Pill Button**: `rounded-3xl hover:rounded-xl`, dual-layer vertical text roll on hover (`-translate-y-6` / `translate-y-0`) with `↗` icon.
- **Floating Adaptive Navbar + Mega Menus**: Transparent white-text header over hero transitioning to frosted `bg-white/60 backdrop-blur-lg rounded-full` on scroll; sliding pill hover indicator; white `rounded-3xl` dropdown cards with live-crossfading square preview image.
- **Circle-Mask Reveal Cards**: `clip-path: circle(0% at 50% 120%)` expanding to `circle(85% at 50% 70%)` on hover with brand color fill and outcome metric.
- **Service Pill Rows**: Two-column underlined rows that transform into full-bleed photo-backed `rounded-full` dark pills on hover with sliding `↗` arrow.
- **Custom Floating Cursor**: Circular `bg-mint` icon cursor on case study/blog cards and pill `"Send Us Your Brief ↗"` cursor over the marquee.

## Page Patterns
1. Mint announcement bar
2. Sticky floating header with mega-menus
3. Rounded full-viewport hero with cycling blurred campaign image, awards laurels, inline-photo headline, platform logos, and office meta
4. Client logo marquee with progressive edge blur
5. Asymmetric editorial intro (`Driving Demand & Discovery`)
6. Dark rounded sticky `Featured Work` showcase (11 case studies)
7. `Our Services` 2-column hover-reveal pill grid
8. Giant `Chasing Consumers / Not Algorithms` kinetic marquee
9. `Legacy In The Making` 3-card tilted sticky scroll stack (Black / Mint / White)
10. `What's New` 3-column insights grid
11. Giant scroll-scrubbed `"Ready to Rise at Seven?"` banner
12. Dark rounded footer with newsletter input, social pills, 3 link columns, full-width wordmark, and legal bar

## Rerun Inputs
workflow: firecrawl-website-design-clone
source_url: https://riseatseven.com/
target_stack: React + Vite + TypeScript + Tailwind CSS + Framer Motion
output: DESIGN.md
