import { type CollectionEntry, getCollection } from 'astro:content';

export type Award = CollectionEntry<'awards'>;

/** 모든 수상, 최근 연도부터. 같은 해는 awards.yaml 에 적은 순서대로. */
export async function getAwards(): Promise<Award[]> {
	const awards = await getCollection('awards');
	return awards.sort((a, b) => b.data.year - a.data.year);
}
