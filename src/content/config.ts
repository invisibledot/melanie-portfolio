import { defineCollection, z } from "astro:content";

export const collections = {
  projects: defineCollection({
    schema: z.object({
      title: z.string(),
      year: z.number(),
      tools: z.array(z.string()),
      cover: z.string(),
      images: z.array(z.string()),
      display: z.enum(["default", "overlay"]).default("default")
    })
  }),
  secrets: defineCollection({
    schema: z.object({
      title: z.string(),
      year: z.number(),
      tools: z.array(z.string()),
      cover: z.string(),
      images: z.array(z.string()),
      display: z.enum(["default", "overlay"]).default("default")
    })
  }),
};