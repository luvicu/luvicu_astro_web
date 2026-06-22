import { defineCollection, z } from "astro:content";

// Categorías oficiales del blog (no forzadas por schema, solo referencia):
// Java, Arquitectura, IA para ingenieros, Sistemas distribuidos,
// Aprendizaje, Construyendo en público, Informática Fracasada
const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	schema: z.object({}),
});
const projectsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		description: z.string(),
		tech: z.array(z.string()).optional().default([]),
		repo: z.string().optional(),
		article: z.string().optional(), // slug de un post relacionado en /blog
		status: z.enum(["idea", "en-construccion", "activo", "finalizado"]),
		featured: z.boolean().optional().default(false),
		draft: z.boolean().optional().default(false),
	}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
	projects: projectsCollection,
};
