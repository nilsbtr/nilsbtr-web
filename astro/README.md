# Astro prototype of the home page

A rebuild of the home page (`src/app/(site)/page.tsx`) in [Astro](https://astro.build), to compare
it with the Next.js version. It lives in its own folder with its own dependencies and does not
touch the Next.js app.

## Run it

```shell
cd astro
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in astro/dist
```

To get a preview URL, create a second Vercel project from this repository and set its
**Root Directory** to `astro`. Vercel detects Astro on its own.

## What is the same

- Design tokens, colors, both themes and the base styles (copied from `src/app/globals.css`).
- Content, links, icons and the order and timing of every entrance.
- Theme switch with the circular reveal. It uses the same storage key as next-themes, so a choice
  carries over between the two versions.
- Consent banner and the rule that nothing is measured before "Allow". The stored answer uses the
  same format as `src/lib/consent.ts`.
- Glow behind the hero, including the drift toward the pointer.

## What is different

- **No React on the page.** Everything is static HTML. The only JavaScript is a small script for
  the theme switch, the glow and the consent banner. Vercel Analytics and Speed Insights are loaded
  only after consent.
- **Entrances are CSS animations** (`src/styles/motion.css`). They start when the HTML is parsed,
  not after hydration, so the text shows even on slow devices.
- **The name is written in one sweep** across the word instead of letter by letter. The heading
  text is now "Nils Böttcher, a developer from Germany" instead of "NilsNils. Böttcher, …".
- **Mobile menu** is a native popover (`popovertarget`), with no JavaScript.
- **Tooltips** on the icon links are pure CSS.
- **Consent banner** is shorter on phones (covers 25% of the screen instead of 37%), and its title
  is no longer an `<h2>`.
- **Fonts** come from Fontsource. Only Outfit and Caveat are preloaded; JetBrains Mono is not
  needed on this page.

## Not built

The other pages, the signed-in state of the account button, the sliding current-page rule
between pages, and an Open Graph image.

## Measurements

Both versions were built locally and loaded in Chromium with a 4× slowed-down CPU and a slow
connection (1.6 Mbit/s, 150 ms latency). Values are the mean of two runs on the home page.

|                          | Next.js | Astro   |
| ------------------------ | ------- | ------- |
| Transferred              | 749 KB  | 232 KB  |
| JavaScript               | 347 KB  | 1.7 KB  |
| Requests                 | 44      | 6       |
| First Contentful Paint   | 1.0 s   | 0.44 s  |
| Largest Contentful Paint | 5.4 s   | 1.4 s   |
| Total Blocking Time      | 150 ms  | 55 ms   |
| Cumulative Layout Shift  | 0       | 0.002   |
| axe violations           | 0       | 0       |

Fonts are now most of the weight (208 KB). The largest file is Caveat (75 KB), which is only used
for "nilsbtr" and "Nils"; drawing both as SVG would remove it.
