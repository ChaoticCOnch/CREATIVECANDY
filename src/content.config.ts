import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, scenes } from './lib/categories';

const link = z.object({ label: z.string(), href: z.string() });
const item = z.object({ title: z.string(), text: z.string() });

/** Site-wide settings and copy: navigation, footer, closing call-to-action, contact details. */
const site = defineCollection({
  loader: glob({ pattern: 'site.md', base: './src/content' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    descriptor: z.string(),
    description: z.string(),
    email: z.string().optional(),
    locality: z.string().optional(),
    country: z.string().optional(),
    social: z.array(z.object({ label: z.string(), href: z.string().default('') })).default([]),
    nav: z.array(link),
    footerNav: z.array(link),
    cta: z.object({
      heading: z.string(),
      text: z.string().optional(),
      button: link,
      secondary: link.optional(),
    }),
    placeholder: z.boolean().default(false),
  }),
});

/** One file per page. The Markdown body (if any) becomes the page's main text. */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    // SEO
    title: z.string(),
    description: z.string(),
    ogImage: z.string().optional(),
    // Page header
    label: z.string().optional(),
    heading: z.string(),
    lead: z.string().optional(),
    // Home
    hero: z.object({ primary: link, secondary: link.optional(), note: z.string().optional() }).optional(),
    doors: z
      .object({
        heading: z.string(),
        items: z.array(
          z.object({ scene: z.enum(scenes), title: z.string(), text: z.string(), link }),
        ),
      })
      .optional(),
    manifesto: z.object({ heading: z.string(), text: z.string() }).optional(),
    featuredWork: z.object({ heading: z.string(), link }).optional(),
    steps: z
      .object({ heading: z.string(), items: z.array(item), note: z.string().optional() })
      .optional(),
    // Scene (kit) pages
    category: z.enum(scenes).optional(),
    problem: z.string().optional(),
    kit: z
      .object({ name: z.string(), price: z.string(), items: z.array(z.string()), button: link.optional() })
      .optional(),
    addOns: z.array(z.string()).optional(),
    note: item.optional(),
    rule: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    relatedWork: z.object({ heading: z.string(), linkLabel: z.string() }).optional(),
    // About
    facts: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
    photo: z.object({ src: z.string(), alt: z.string() }).optional(),
    // South Africa
    packages: z
      .object({
        heading: z.string(),
        items: z.array(z.object({ name: z.string(), price: z.string() })),
        note: z.string().optional(),
      })
      .optional(),
    // Work index
    filters: z.object({ label: z.string(), all: z.string(), empty: z.string() }).optional(),
    // Contact
    form: z
      .object({
        name: z.string(),
        submit: z.string(),
        requiredNote: z.string().optional(),
        fields: z.array(
          z.object({
            name: z.string().regex(/^[a-z][a-z0-9-_]*$/),
            label: z.string(),
            type: z.enum(['text', 'email', 'tel', 'url', 'date', 'textarea', 'select', 'radio', 'budget']),
            required: z.boolean().default(false),
            hint: z.string().optional(),
            autocomplete: z.string().optional(),
            /** select/radio: the choices. budget: the currencies. */
            options: z.array(z.string()).optional(),
          }),
        ),
      })
      .optional(),
    formNote: z.string().optional(),
    success: z.object({ heading: z.string(), text: z.string(), link }).optional(),
    secondary: link.optional(),
    placeholder: z.boolean().default(false),
  }),
});

/** Case studies. File name = URL, e.g. work/bauhaus-controller.md → /work/bauhaus-controller/ */
const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** One-line result, shown under the title and on cards */
    summary: z.string(),
    description: z.string(),
    categories: z.array(z.enum(categories)).min(1),
    client: z.string().optional(),
    year: z.union([z.number(), z.string()]).optional(),
    /** "What I made": the deliverables */
    deliverables: z.array(z.string()).default([]),
    quote: z.object({ text: z.string(), by: z.string() }).optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    cover: z
      .object({ ground: z.enum(['sugar', 'licorice', 'candy-apple']).default('sugar') })
      .default({ ground: 'sugar' }),
    // Real cover image in /public, e.g. { src: "/work/bauhaus-controller/cover.jpg", alt: "…" }
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    ogImage: z.string().optional(),
    /** Drafts are left out of the build entirely */
    draft: z.boolean().default(false),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { site, pages, work };
