# Trustnex Business Solutions — Website

Marketing site for Trustnex Business Solutions (Dubai), built from the Figma design
(`projects` file → Home, About Us, Services, Contact Us frames).

Built with [Astro 5](https://astro.build) — outputs plain static HTML/CSS with a few
small scripts, so it can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, S3, cPanel…).

## Commands

| Command               | What it does                                             |
| --------------------- | -------------------------------------------------------- |
| `npm install`         | Install dependencies (Node 20+)                          |
| `npm run dev`         | Dev server at http://localhost:4321                      |
| `npm run build`       | Checks icons, then builds the static site into `dist/`  |
| `npm run preview`     | Serves the built `dist/` locally                         |
| `npm run check:icons` | Verifies every icon used is in the icon-font subset      |

## Structure

```
src/
  data/site.ts        ← firm details (phone, email, address, licenses), nav, footer links,
                        and the 7 practice divisions (shared by Home, Services, forms)
  data/icons.ts       ← Material Symbols icon names used (font is subset to these)
  layouts/Base.astro  ← <head>, SEO/OG tags, fonts, top bar, header, footer
  components/         ← TopBar, Header (with mobile menu), Footer, Logo, PageHero, Icon
  pages/              ← index (Home), about, services, contact, 404
  scripts/forms.ts    ← lead-form submission logic
  styles/global.css   ← design tokens (colours sampled from Figma) + shared components
  assets/             ← images & logo (optimized to WebP/srcset at build time)
public/               ← favicon, apple-touch-icon, logo for social sharing
datas/                ← original source images supplied by the client
```

Most copy changes happen directly in the page files; contact details live in `src/data/site.ts`.

## Review deployment (GitHub Pages)

Every push to `main` builds and deploys the site to GitHub Pages via
`.github/workflows/deploy.yml`:

**https://rawasrazak3.github.io/trustnex-website/**

The workflow serves the site from the `/trustnex-website/` sub-path (`BASE_PATH`) and adds a
`noindex` tag (`PUBLIC_NOINDEX=true`) so the draft isn't picked up by search engines. Internal
links go through `url()` in `src/lib/url.ts` so they work both there and on the real domain.

Feedback: open an Issue on the repository (one per suggestion makes it easy to track).

## Forms

Both lead forms (Contact → "Request a Strategic Consultation", Services → "Direct Service
Dossier Request") are handled by `src/scripts/forms.ts`:

- **With a form backend:** copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT`
  (e.g. a Formspree/Basin/Getform URL). Submissions are POSTed there and the visitor sees
  an inline success message.
- **Without one (default):** the visitor's email app opens with a pre-filled message to
  `info@trustnexsolutions.com`.

Each form has a hidden honeypot field (`_gotcha`) for basic spam filtering.

## Icons

Icons use Google's Material Symbols (same set as the Figma). The font request is subset to the
names in `src/data/icons.ts`. When you add `<Icon name="…" />`, add the name there too —
`npm run build` fails with a clear message if you forget.

## Before launch

- Set the production domain in `astro.config.mjs` (`site`) — used for canonical/OG URLs.
- Replace placeholder business data from the design if it isn't final (license numbers,
  phone numbers, team members, testimonial, statistics).
- Team portraits, the About boardroom photo and the testimonial avatar were taken from the
  Figma render at 2× (no originals were supplied). Swap in originals in `src/assets/images/`
  when available. Note: two team photos show "Everlink Nova" signage in the background.
- Footer legal items (Regulatory Disclosures, Terms, Privacy) are plain text until those
  pages exist.
