import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 글: src/content/blog/<주소>/index.md
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '*/index.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional(),
			pubDate: z.coerce.date(),
			series: z.string().optional(),
			tags: z.array(z.string()).default([]),
			// 링크를 공유할 때 보이는 그림
			cover: image().optional(),
			// Velog 에서 옮긴 글의 원래 주소 (velog.io/@desafin/<velogSlug>)
			velogSlug: z.string().optional(),
		}),
});

// 프로젝트: src/content/projects/<주소>/index.md
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '*/index.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			icon: image().optional(),
			cover: image(),
			coverAlt: z.string(),
			platforms: z.array(z.string()),
			stack: z.array(z.string()),
			license: z.string().optional(),
			repo: z.url(),
			download: z.url().optional(),
			// 목록에서의 순서. 작은 수가 먼저.
			order: z.number().default(100),
		}),
});

export const collections = { blog, projects };
