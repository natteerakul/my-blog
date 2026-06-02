import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title:       z.string(),
    description: z.string().optional(),
    pubDate:     z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    coverImage:  z.string().optional(),
    tags:        z.array(z.string()).optional().default([]),
    gallery:     z.array(z.string()).optional().default([]),
    video:       z.string().optional(),
    draft:       z.boolean().optional().default(false),
  }),
});

export const collections = { posts };
