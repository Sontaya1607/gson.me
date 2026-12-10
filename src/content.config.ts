import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const about = defineCollection({
	loader: glob({ pattern: '**/index.md', base: './src/content/about' }),
	schema: z.object({
		name: z.string(),
		handle: z.string(),
		domain: z.string(),
		role: z.string(),
		location: z.string(),
		email: z.string().email(),
		phone: z.string(),
		phoneHref: z.string(),
		github: z.string().url(),
		githubLabel: z.string(),
		linkedin: z.string().url(),
		summary: z.string(),
		education: z.object({
			institution: z.string(),
			location: z.string(),
			degree: z.string(),
			gpa: z.string(),
			period: z.string(),
		}),
		skills: z.array(
			z.object({
				title: z.string(),
				items: z.array(z.string()),
			}),
		),
	}),
});

const uses = defineCollection({
	loader: glob({ pattern: '**/index.md', base: './src/content/uses' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
	}),
});

const work = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
	schema: z.object({
		title: z.string(),
		company: z.string(),
		period: z.string(),
		tech: z.array(z.string()),
		order: z.number().default(100),
	}),
});

const experience = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
	schema: z.object({
		role: z.string(),
		company: z.string(),
		location: z.string(),
		period: z.string(),
		order: z.number().default(100),
	}),
});

export const collections = { about, uses, work, experience };
