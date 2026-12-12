import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per post in src/content/blog/. The file name is the URL: my-post.md -> /blog/my-post/.
const blog = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
	schema: z.object({
		title: z.string().max(65),
		description: z.string().max(160),
		published: z.coerce.date(),
		/** Set only when the content really changed after publishing. */
		updated: z.coerce.date().optional(),
		sources: z.array(z.object({ label: z.string(), url: z.url().optional() })).optional(),
	}),
});

export const collections = { blog };
