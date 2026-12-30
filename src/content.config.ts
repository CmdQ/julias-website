import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pagesCollection = defineCollection({
	loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
	schema: ({ image }) => z.object({
		title: z.string(),
		heading: z.string().optional(),
		description: z.string().optional(),
		lead: z.string().optional(),
		hero: z.enum(['stage', 'flip', 'banner', 'showcase']).optional(),
		image: image().optional(),
		imageAlt: z.string().optional(),
		action: z.object({ label: z.string(), href: z.string() }).optional(),
	}),
});

export const collections = {
	pages: pagesCollection,
};
