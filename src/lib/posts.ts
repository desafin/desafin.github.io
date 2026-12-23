import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
/** 프로젝트를 다룬 글. "프로젝트"에 카드로 나온다. */
export type Writeup = Post & { data: { project: NonNullable<Post['data']['project']> } };

export const isWriteup = (post: Post): post is Writeup => post.data.project !== undefined;

/** 모든 글, 최신순. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog');
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 기록: 프로젝트를 다룬 글을 뺀 나머지. 순서는 그대로다. */
export const notesOf = (posts: Post[]): Post[] => posts.filter((post) => !isWriteup(post));

/** 프로젝트를 다룬 글, project.order 순. */
export const writeupsOf = (posts: Post[]): Writeup[] =>
	posts.filter(isWriteup).sort((a, b) => a.data.project.order - b.data.project.order);

/** 기록, 최신순. */
export const getNotes = async () => notesOf(await getPosts());

/** 프로젝트를 다룬 글, project.order 순. */
export const getWriteups = async () => writeupsOf(await getPosts());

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
