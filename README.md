[README.md](https://github.com/user-attachments/files/35970013/README.md)
# Creative Candy studio website

Astro static site, deployed to Netlify. Only one dependency: `astro`.

- **Visual design:** the **Creative Candy 2027** design system (claude.ai artifact "Creative Candy 2027").
- **Copy:** the **Creative Candy — Website & LinkedIn Content** doc.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serves dist/ locally
```

## Editing copy (no code needed)

All text lives in `src/content/` as Markdown. The part between the `---` lines (frontmatter) holds headings, lists, prices and SEO fields; anything below it is body text.

| File | Page | What's in it |
| --- | --- | --- |
| `site.md` | every page | Navigation, footer, tagline, closing call-to-action, email, social links |
| `pages/home.md` | `/` | Hero, three doors, "Built on a grid", selected work, how it works |
| `pages/coffee.md`, `games.md`, `music.md` | kit pages | Hero, problem, kit (name, price, contents), add-ons, note or rule, FAQ |
| `pages/about.md` | `/about` | Heading, body text, quick facts, optional photo |
| `pages/south-africa.md` | `/south-africa` | Rand packages and the B-BBEE note |
| `pages/work.md` | `/work` | Intro and filter labels |
| `pages/contact.md` | `/contact` | Heading, **form fields**, "Prefer email?", thank-you message |
| `work/*.md` | `/work/<file-name>/` | One file per case study |

Every page has a `title` (browser tab and search result) and a `description` (search snippet, about 150 characters). The page copy comes from the content doc. The `title` and `description` lines were written from that copy; adjust them if you like.

Headlines are set lowercase by the stylesheet, as the brand guide asks. Type them in normal case; a full stop at the end is part of the look. Small labels are set UPPERCASE automatically.

If a value contains a colon followed by a space, wrap it in double quotes: `lead: "Our home: its colour"`.

### Still to fill in

Each build ends with a list of content files still marked `placeholder: true`. When you finish one, set it to `placeholder: false`.

- **South Africa prices**: `pages/south-africa.md` still says `R[your rate]` for all four packages.
- **Case studies**: `work/bauhaus-controller.md`, `children-of-the-sun.md`, `creative-candy-branding.md` and `acs.md` have titles and one-line summaries only. Follow the doc's template:
  - the brief (body text)
  - `deliverables` ("What I made")
  - images
  - an optional client `quote`
- **Roaster Kit concept**: `work/roaster-kit-concept.md` is a draft (`draft: true`), so it isn't published. When it's ready, set `draft: false` and `featured: true` to put it on the home page.
- **Images**:
  - Project images go in `public/work/<project>/`, about 1600×900, added with `image: { src, alt }`. Until then each case study shows a generated Bauhaus cover in its scene's shape.
  - Your headshot goes in `public/about/`, then uncomment `photo:` in `pages/about.md`.
- **LinkedIn**: add your profile or company URL in `site.md` (`social`). It's hidden while empty.

### Case-study fields

- `categories`: any of `coffee`, `games`, `music`, `brand`. They drive the `/work` filter, the related work on each kit page, and the "Want one like this?" link. Brand links to the South Africa page.
- `featured: true` shows the project on the home page (the first 3 by `order`).
- `cover.ground`: `sugar`, `licorice` or `candy-apple`, for the generated cover.

### Contact form fields

Edit `form.fields` in `pages/contact.md`. Each field has a `name` (lowercase, no spaces), a `label` and a `type`, and optionally `required`, `hint`, `autocomplete` and `options`.

Types: `text`, `email`, `tel`, `url`, `date`, `textarea`, `select`, `radio`, `budget`.

"Rough budget" is a `budget` field: a currency dropdown (GBP / USD / ZAR, from the doc) next to an amount box.

Kit buttons link to `/contact/?kit=…`, which pre-selects that kit in "Which kit?".

## Deploying to Netlify

1. Push this folder to a Git repository and choose **Add new site → Import an existing project** in Netlify. `netlify.toml` already sets the build command (`npm run build`), the publish folder (`dist`) and Node 22.
2. Netlify passes the site's address to the build (`URL`), and the site uses it for canonical links, the sitemap, `robots.txt` and Open Graph URLs. Add your domain in Netlify and redeploy; no code change is needed.
3. **Turn on form detection** on the site's **Forms** page (newer sites have it off by default), then redeploy. The `contact` form then appears there.
4. **Email notifications to jacques.creative365@gmail.com**: in the site's settings, go to **Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**, then choose the `contact` form.

I couldn't open Netlify's docs while building this, so menu labels may differ slightly; Netlify's Forms docs have the current steps and plan limits.

The form posts to `/contact/thanks/` and uses a honeypot field (`bot-field`) to catch spam bots.

## How the design system is applied

Tokens are CSS custom properties at the top of `src/styles/global.css`, named as in the design system.

- **Colour**: candy apple, apricot, licorice and sugar, plus `ink-muted` (#555555 on sugar, #B3B3B3 on licorice) for secondary text.
- **Gradient**: `linear-gradient(135deg, #F0514C 0%, #EC7454 100%)`. That's the brand guide's −45°, running candy apple at top-left to apricot at bottom-right, the same direction as the gradient inside the submark file. It's used only for big moments: the hero on the kit, About and South Africa pages, the closing call-to-action band, and the share image.
- **Type**: Titillium Web, self-hosted from `src/assets/fonts/` (400, 600 and 700, latin subset, OFL licence). The scale is display 92, h1 64, h2 40, h3 28 (SemiBold), body-lg 20, body 17, body-sm 15, label 14 bold uppercase and button 19 bold. Large sizes scale down on phones.
- **Layout**:
  - 8-pt spacing (8–128)
  - 1200px container with a 24px gutter
  - section padding of 96 on desktop and 48 on mobile
  - square corners, except buttons and fields (8px)
- **Bauhaus layer**:
  - Scene shapes: circle = coffee, square = games, triangle = music. Brand uses an open ring (the design system gives it no shape).
  - Sugar rings at low opacity bleed off corners, at most two per layout.
  - Each layout has one solid licorice square.
  - The visible column grid shows on white and licorice grounds, but not on the gradient, where white hairlines behind white type would fail contrast.
- **Buttons**: candy apple with 19px bold sugar text; hover turns them licorice. On licorice grounds the hover flips to sugar. On the gradient the button is licorice.
- **Logos** come from `public/logo/` as `<img>` files: `horizontal_color` in the header, `stacked_white` in the footer, `stacked_color` in the big white spots, and `submark_white` on the gradient.
- **Hero mark**: the home hero is licorice, as the content doc asks. The mark is `submark_white` on a candy-apple panel; the design system puts white logos on dark grounds, which gives the "red" the doc mentions without breaking that rule. The mark is inlined in `src/components/ApertureMark.astro` with renamed ids and no shared classes, so it can't clash with the other logo files.
- **Motion** (0.4–0.7s per move):
  - The aperture opens on load (700ms) and ends exactly on the logo artwork.
  - Shapes slide in from the edges, and rings scale up from their corners.
  - Cards lift 4px on hover.
  - With reduced motion turned on, everything shows its end state without animating.

## Accessibility and contrast

Measured on the built site at 320–1440px wide:

| Text | Worst-case contrast | WCAG AA |
| --- | --- | --- |
| Sugar on candy apple (buttons, 19px bold) | 3.51:1 | Pass (large text, 3:1) |
| Sugar headlines on the gradient (40–64px bold) | 3.04:1 | Pass, just |
| Sugar CTA line on the gradient (24px bold) | 3.08:1 | Pass, just |
| Licorice labels and links on the gradient | 6.0:1 or better | Pass at any size |
| Candy apple on licorice (kit price, footer labels) | 6.0:1 | Pass |
| Body text, licorice on sugar | 21:1 | Pass |

White type on the gradient passes only because it is large and bold and sits on the candy-apple half; shapes are kept out from behind it. Don't put white body-size text, or any text on pure apricot, onto the gradient.

Also included:
- a skip link
- visible focus outlines
- `aria-current` in the navigation
- a keyboard-operable mobile menu that closes with Esc
- filter buttons that use `aria-pressed` and announce result counts
- inline form errors, with focus moved to the first problem field

Without JavaScript, the menu shows as a list and the work page shows every project.

## Performance and SEO

Lighthouse (mobile, throttled) scores 100 for Performance, Accessibility, Best Practices and SEO on every page. LCP is about 1.1–1.2 s and CLS is 0.

Each page has its own title, meta description and canonical link, plus Open Graph and Twitter tags. The default share image is `public/og-default.jpg` (1200×630, the design system's banner recipe). `schema.org` Organization data (name, Pretoria address, email, Instagram and Behance) is in every page. `sitemap.xml` and `robots.txt` are generated at build time.

## Project structure

```
src/
  content/          ← all copy (Markdown)
  content.config.ts ← content schema (which fields each file can have)
  components/       ← Header, Footer, PageHero, CtaBand, DisciplinePage, WorkCard, ContactForm, ApertureMark…
  layouts/          ← BaseLayout (head, SEO, schema, header, footer)
  pages/            ← routes
  lib/              ← content helpers; scenes, shapes and kit links
  styles/global.css ← design tokens and base styles
  assets/fonts/     ← self-hosted Titillium Web
public/
  logo/             ← the 9 original logo SVGs
  favicon.svg/.ico, apple-touch-icon.png, icon-192/512.png, social-avatar.png, og-default.jpg
integrations/
  placeholder-report.mjs ← lists unfinished content after each build
```
