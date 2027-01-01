# Brand Colours

The colours used on the site, and in the logo and LinkedIn banner files in the `Personal Branding` folder. Each one is defined once as a CSS variable in `:root` in [`src/index.css`](src/index.css). To change a colour, edit it there and update this file. The logo and banner files need changing separately.

## Brand

| Colour | Hex | CSS variable | Used for |
|---|---|---|---|
| Yellow | `#FFF200` | `--brand-yellow` | Logo, headings, buttons, footer line |
| Banner green | `#007A3A` | `--brand-green-hero` | Banner, tech tags, footer logo background |
| Deep green | `#005C2C` | `--brand-green-deep` | Certifications |
| Bright green | `#19D67A` | `--brand-green-bright` | Success message |
| Black | `#020705` | `--black` | Footer, text on yellow, browser icon background |

## Backgrounds and borders

| Colour | Hex | CSS variable | Used for |
|---|---|---|---|
| Dark green | `#12261B` | `--bg` | Page background, Projects section, form fields |
| Card green | `#1D3A2A` | `--surface` | Project cards, contact form |
| Border | `#35593F` | `--border` | Project card borders, loading spinner |
| Strong border | `#7FA58C` | `--border-strong` | Form field borders |

## Text and messages

| Colour | Hex | CSS variable | Used for |
|---|---|---|---|
| White | `#FFFFFF` | `--text` | Main text |
| Soft white | `#D3DFD7` | `--text-muted` | Project descriptions, footer text |
| Error red | `#FF9A9A` | `--error` | Form errors, required field markers |

## Effects

Shadows and the dimmed page behind the contact form use black (`#000000`) at 25% to 70% opacity.

## Banner artwork only

These are set inside `public/assets/images/branding/hero-artwork-green.svg` and the LinkedIn banner files, not in the CSS. The site's banner artwork also uses yellow, white and banner green from above.

| Colour | Hex | Used for |
|---|---|---|
| Cloud green | `#008A43` | Cloud fill; server racks on the yellow banner |
| Rack green | `#00552A` | Server racks |
| Rack outline | `#003D1D` | Server rack edges |
| Mint | `#8CF0B8` | Server lights; line dots on the yellow-on-black banner |
