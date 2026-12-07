// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import placeholderReport from './integrations/placeholder-report.mjs';

// Netlify sets URL to the site's primary address during builds, so canonical
// links, the sitemap and Open Graph URLs always point at the live domain.
const site = process.env.URL || 'http://localhost:4321';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Each page's CSS is small; inlining removes a render-blocking request.
    inlineStylesheets: 'always',
  },
  // Titillium Web (Regular 400, SemiBold 600 for h3, Bold 700; latin subset) is self-hosted from
  // src/assets/fonts. Astro adds @font-face rules, preload links and a
  // metric-matched Arial fallback so text doesn't jump when the font loads.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Titillium Web',
      cssVariable: '--font-titillium',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/titillium-web-400-latin.woff2'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/titillium-web-600-latin.woff2'] },
          { weight: 700, style: 'normal', src: ['./src/assets/fonts/titillium-web-700-latin.woff2'] },
        ],
      },
    },
  ],
  integrations: [placeholderReport()],
});
