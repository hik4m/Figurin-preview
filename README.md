# My Figurin

My Figurin is an anime collectible figure storefront and design-system preview focused on a playful, modern shopping experience.

## Project Structure

- `index.html`: page structure and content.
- `styles.css`: all page styles and responsive rules.
- `app.js`: interactions, animation demos, design-system explorer, and palette data.
- `Color.txt`: source color and typography tokens for the eight visual themes.

## Design Themes

The palette explorer is synchronized with the eight themes in `Color.txt`:

- Starfall Indigo
- Berry Cloud
- Firefly Lake
- Scarlet Sakura Pop
- Sakura Bounce
- Sky Marigold
- Lavender Rose
- Cuy Presets

Each palette supports Light and Dark modes. Values explicitly defined in `Color.txt` remain the source of truth for that palette's native mode. Complementary mode values and additional semantic tokens are derived in `app.js`.

Typography presets remain independent from color palette selection.

## Guided Preview Flow

The website opens with a full-screen landing page and interactive 3D figure. The user starts the preview setup manually.

1. Palette: choose one of eight palettes, Light or Dark mode, and Gradient or Non-gradient styling.
2. Typography: choose Heading, Body, Decorative, and Monospace fonts independently, including font weights.
3. Animation: choose one animation from each of the seven A-G categories, then tune duration, intensity, easing, trigger, and reduced motion.
4. Review: inspect the complete palette, typography, and motion configuration. Previous navigation remains available at every step.
5. Confirm: apply the configuration and reveal the storefront preview.

The storefront preview includes the home page, collection listing, product detail, auction, cart, and simulated checkout. Cart, auction, and checkout actions are prototype interactions and do not process real payments or bids.

## Palette additions

The original seven palettes from `Color.txt` remain intact. The additional `Cuy Presets` theme adds a paper-inspired neo-brutalist style with notebook lines, teal accents, pastel sticky-note colors, hard-offset shadows, Kalam / Plus Jakarta Sans / Caveat / JetBrains Mono typography recommendations, and complementary Light and Dark modes.
