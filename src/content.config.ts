import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Posts live in src/content/blog/<lang>/<slug>.mdx
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string().optional(),
      description: z.string(),
      pubDate: z.coerce.date(),
      cover: image().optional(),
      draft: z.boolean().default(false),
      // URL (shown as domain) or plain-text citation
      sources: z.array(z.string()).default([]),
    }),
});

// Service pages: src/content/services/<lang>/<slug>.mdx (tests nested under tester/)
const services = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/services" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      imagePosition: z.string().default("center"),
      order: z.number().default(99),
      prices: z.array(z.string()).default([]),
    }),
});

export const collections = { blog, services };
