import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 모든 글, 최신순. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog');
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 시리즈마다의 글, 쓴 순서대로. 시리즈는 최근 글이 있는 것부터. */
export function groupBySeries(posts: Post[]): { name: string; posts: Post[] }[] {
	const groups = new Map<string, Post[]>();
	for (const post of posts) {
		if (!post.data.series) continue;
		groups.set(post.data.series, [post, ...(groups.get(post.data.series) ?? [])]);
	}
	return [...groups].map(([name, posts]) => ({ name, posts }));
}

/** 태그마다의 글, 최신순. 글이 많은 태그부터. */
export function groupByTag(posts: Post[]): { name: string; posts: Post[] }[] {
	const groups = new Map<string, Post[]>();
	for (const post of posts) {
		for (const tag of post.data.tags) groups.set(tag, [...(groups.get(tag) ?? []), post]);
	}
	return [...groups]
		.map(([name, posts]) => ({ name, posts }))
		.sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'ko'));
}
