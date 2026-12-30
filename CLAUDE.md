# Lotta site

A small static site about Lotta, an iPhone app that is coming soon: a landing page at `/` plus privacy,
terms and support pages. Plain HTML and CSS, with a small TypeScript build script.

**Current stage:** published on GitHub Pages for development. It will move to Cloudflare
Workers Static Assets later; see the checklist in `README.md`.

## Privacy rules

These are promises to visitors. Do not weaken them without the owner's explicit approval.

- No analytics, tracking pixels, cookies or third-party scripts. Self-host any fonts.
- Never store IP addresses. Keep Workers `observability` disabled.
- Static files only. Do not add server code, forms, a database or email sending without
  the owner's approval.
- Never commit secrets, print them or ask for them in chat. The site needs none today.

## Content rules

- The app and the site are called Lotta. Name, tagline and addresses come only from
  `src/config.ts`. In pages use `{{name}}` mid-sentence, `{{Name}}` at the start of one,
  and `{{kind}}` for what the app is ("a private spending tracker").
- The status line and Pro prices also live in `src/config.ts`: use `{{status}}`,
  `{{priceMonthly}}`, `{{priceYearly}}` and `{{priceOnce}}`.
- `contactEmail` is empty, so no page offers a way to write to us. `{{contactLink}}` works once
  it is set. `siteUrl` is also empty until there is a domain; do not guess either one.
- `web/static/social.png` contains the app name, so redraw it if the name changes.
- The site reads as finished. The app is "Coming soon to iPhone": don't imply it can be
  downloaded until it can.
- Facts confirmed by the owner: entries stay on the phone, nothing is sent to us, no iCloud
  sync, entering purchases is free, and Pro is an Apple in-app purchase. Pro's features are not
  confirmed, so don't list any.
- Do not invent legal claims or facts. Ask the owner. Change the date on the privacy or terms
  page whenever its meaning changes.
- Pages must work on a phone, in dark mode, by keyboard, and with JavaScript off.

## Visual style

Friendly and product-first, with a structure inspired by Rocket Money's site. Never copy its
text, images or brand. System fonts, a white page (near black in dark mode), large rounded
panels tinted pale green, pill buttons and a dark green footer. The greens come from the logo.
Use the variables at the top of `web/static/styles.css` and keep text contrast at 4.5:1 or better.

- The landing page is a split hero, alternating picture and text rows, a two-column panel and
  a short grid. Other pages are a narrow reading column.
- Soft shadows and rounded cards are fine. Avoid scroll animation, numbered feature cards,
  decorative gradients and saying the same thing twice.
- Copy is short and factual. No slogans in matched halves.
- The phone drawing is a stand-in. Replace it with a real screenshot when there is one.
- Don't show app features that aren't confirmed. No reviews, ratings, press logos or
  download buttons until they are real.
- `logo.png` in the repo root is the original logo. `icon.png`, `favicon.png`,
  `apple-touch-icon.png` and `social.png` in `web/static/` are made from it: the green mark is
  cut out and centred on a flat cream tile. The root file is not published.

## Layout

- `src/config.ts`: settings that are safe to publish
- `src/layout.ts`: shared page shell
- `web/pages/`: page bodies, with JSON metadata in the first comment
- `web/static/`: files copied as they are, including `_headers`
- `scripts/build.ts`: builds `web/` into `docs/`. `docs/` is generated but committed,
  because GitHub Pages serves it. Never edit it by hand; rebuild after every change.
- In page sources, start internal links with `/`. The build makes them relative.

## Commands

- `npm run dev`: build and serve locally. Run it again after changing a page.
- `npm run build`: build only
- `npm run check`: type check

The owner reviews between steps. Do not deploy, or delete anything in the
Cloudflare account, unless asked.
