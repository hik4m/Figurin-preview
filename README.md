# My Figurin

My Figurin is an anime collectible figure storefront and design-system preview focused on a playful, modern shopping experience.

## Project Structure

- `index.html`: page structure and content.
- `styles.css`: all page styles and responsive rules.
- `app.js`: interactions, animation demos, design-system explorer, and palette data.
- `Color.txt`: source color and typography tokens for the seven visual themes.

## Design Themes

The palette explorer is synchronized with the seven themes in `Color.txt`:

- Starfall Indigo
- Berry Cloud
- Firefly Lake
- Scarlet Sakura Pop
- Sakura Bounce
- Sky Marigold
- Lavender Rose

Each palette supports Light and Dark modes. Values explicitly defined in `Color.txt` remain the source of truth for that palette's native mode. Complementary mode values and additional semantic tokens are derived in `app.js`.

Typography presets remain independent from color palette selection.

## Run Locally

Open `index.html` in a modern browser. The page loads `styles.css` and `app.js` as separate files. Google Fonts and the 3D preview may require an internet connection.

## Design Notes

- Keep palette definitions synchronized with `Color.txt`.
- Preserve exact source color values when updating palette data.
- Keep typography and motion settings independent from palette selection.
- Respect reduced-motion preferences and accessible color contrast.
