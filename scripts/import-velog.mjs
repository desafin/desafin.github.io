// Velog 공개 글을 src/content/blog/<slug>/index.md 로 가져온다. 이미지도 내려받아 글 옆에 둔다.
//
//   node scripts/import-velog.mjs           이미 있는 글은 건너뛴다
//   node scripts/import-velog.mjs --force   있는 글도 다시 만든다 (직접 고친 내용은 사라진다)
//
// 본문은 그대로 두고 다음만 바꾼다: 이미지 주소(로컬 파일로), 코드 블록 언어 이름의 대소문자,
// Velog 에 올라가다 만 이미지(blob: 주소) 줄 삭제.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const USERNAME = 'desafin';
const API = 'https://v3.velog.io/graphql';
const OUT = fileURLToPath(new URL('../src/content/blog/', import.meta.url));
const FORCE = process.argv.includes('--force');

// Velog 주소(url_slug) → 이 사이트의 주소. 여기 없는 글은 Velog 주소를 다듬어 쓴다.
const SLUGS = {
	'골절-데이터셋을-이용한-객체-검출-모델-생성-실패-과정': 'fracture-detection-failure',
	'kaggleDogs-vs.-Cats-Redux-Kernels-Edition': 'kaggle-dogs-vs-cats',
	'인프런-처음하는-딥러닝과-파이토치를-완강하며': 'pytorch-course-review',
	'모델훈련을-함수화-하여-코드의-재사용성-높이기': 'reusable-training-functions',
	'Iris-Classfication-모델-Pytorch로-생성하기': 'iris-classification',
	'파이토치의-오차역전파법': 'pytorch-autograd',
	'파이토치-실습': 'pytorch-practice',
	'인공-신경망의-종류': 'neural-network-types',
	'np.array를-이용한-행렬의-연산': 'numpy-array-operations',
	'numpy-특정값으로-배열생성': 'numpy-array-creation',
	Numpy: 'numpy-ndarray',
	'텐서-조건-연산': 'tensor-conditional-operations',
	'텐서-인덱싱': 'tensor-indexing',
	'파이토치-기본문법-이해텐서연산': 'tensor-operations',
	'파이토치-기본-문법-이해-텐서변환': 'tensor-reshaping',
	'가중치의-초기값': 'weight-initialization',
	'오차역전파법': 'backpropagation',
	'신경망-학습': 'neural-network-training',
	'신경망': 'neural-networks',
	'밑바닥-부터-시작하는-딥러닝': 'deep-learning-glossary',
	'로아커-불량-검출-프로젝트': 'loacker-defect-detection',
	'포즈-추정AI백그라운드-제거AI를-이용한-스쿼트-카운터': 'squat-counter',
	'인간의-패배기계의-승리-MNIST-프로젝트-dxkpx8hm': 'mnist-digit-recognition',
	'프로젝트고용노동부-해커톤-4차-우수상-수상-세상과-이어주다': 'hackathon-award',
};

async function gql(query, variables) {
	const res = await fetch(API, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ query, variables }),
		signal: AbortSignal.timeout(30_000),
	});
	const json = await res.json();
	if (json.errors) throw new Error(JSON.stringify(json.errors));
	return json.data;
}

async function listPosts() {
	const all = [];
	let cursor;
	for (;;) {
		const { posts } = await gql(
			`query($input: GetPostsInput!) { posts(input: $input) { id url_slug } }`,
			{ input: { username: USERNAME, limit: 50, ...(cursor ? { cursor } : {}) } },
		);
		const fresh = posts.filter((p) => !all.some((a) => a.id === p.id));
		all.push(...fresh);
		if (fresh.length === 0 || posts.length < 50) return all;
		cursor = posts.at(-1).id;
	}
}

async function readPost(url_slug) {
	const { post } = await gql(
		`query($input: ReadPostInput!) { post(input: $input) {
			title body released_at tags thumbnail url_slug series { name }
		} }`,
		{ input: { username: USERNAME, url_slug } },
	);
	return post;
}

const IMAGE = /!\[([^\]]*)\]\((https:\/\/velog\.velcdn\.com\/[^)\s]+)\)/g;
const extOf = (url) => (path.extname(new URL(url).pathname) || '.png').toLowerCase();

// 검색 엔진과 링크 미리보기에 쓰는 요약. 코드, 이미지, 주소, 소제목, 문법 기호를 걷어 낸 본문의 앞부분.
function excerpt(markdown) {
	let text = markdown
		.replace(/^[ \t>]*```[\s\S]*?^[ \t>]*```[ \t]*$/gm, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/https?:\/\/\S+/g, ' ');
	text = text.replace(/^[ \t>]*#{1,6}.*$/gm, ' '); // 소제목은 요약에 넣지 않는다
	for (let i = 0; i < 3; i++) text = text.replace(/^[ \t]*(>+|[-*+]|\d+\.)[ \t]*/gm, '');
	text = text.replace(/[*_`\\]/g, '').replace(/\s+/g, ' ').trim();
	if (text.length < 20) return undefined;
	return text.length > 140 ? `${text.slice(0, 139).trimEnd()}…` : text;
}

async function importPost(post) {
	const slug = SLUGS[post.url_slug] ?? post.url_slug.replace(/[^\p{L}\p{N}-]+/gu, '').toLowerCase();
	const dir = path.join(OUT, slug);
	const exists = await fs.access(dir).then(() => true, () => false);
	if (exists && !FORCE) return { slug, skipped: true };

	let body = post.body.replace(/\r\n/g, '\n');

	// 올라가다 만 이미지: Velog 에서도 깨져 있다.
	const dropped = (body.match(/^.*\]\(blob:[^)]*\).*\n?/gm) ?? []).length;
	body = body.replace(/^.*\]\(blob:[^)]*\).*\n?/gm, '');

	const files = new Map(); // 원래 주소 → images/NN.ext
	for (const [, , url] of body.matchAll(IMAGE)) {
		if (!files.has(url)) files.set(url, `images/${String(files.size + 1).padStart(2, '0')}${extOf(url)}`);
	}
	let cover;
	if (post.thumbnail?.startsWith('https://velog.velcdn.com/')) {
		if (!files.has(post.thumbnail)) files.set(post.thumbnail, `images/cover${extOf(post.thumbnail)}`);
		cover = files.get(post.thumbnail);
	}

	await fs.rm(dir, { recursive: true, force: true });
	await fs.mkdir(path.join(dir, 'images'), { recursive: true });
	await Promise.all(
		[...files].map(async ([url, file]) => {
			const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
			if (!res.ok) throw new Error(`${res.status} ${url}`);
			await fs.writeFile(path.join(dir, file), Buffer.from(await res.arrayBuffer()));
		}),
	);
	if (files.size === 0) await fs.rmdir(path.join(dir, 'images'));

	body = body
		.replace(IMAGE, (_, alt, url) => `![${alt}](./${files.get(url)})`)
		.replace(/^([ \t>]*```)([A-Za-z0-9+#-]+)[ \t]*$/gm, (_, fence, lang) => fence + lang.toLowerCase());

	const front = {
		title: post.title.trim(),
		description: excerpt(body),
		pubDate: post.released_at,
		series: post.series?.name,
		tags: post.tags?.length ? post.tags : undefined,
		cover: cover && `./${cover}`,
		velogSlug: post.url_slug,
	};
	const yaml = Object.entries(front)
		.filter(([, value]) => value !== undefined)
		.map(([key, value]) => `${key}: ${key === 'pubDate' ? value : JSON.stringify(value)}`)
		.join('\n');
	await fs.writeFile(path.join(dir, 'index.md'), `---\n${yaml}\n---\n\n${body.trimEnd()}\n`);
	return { slug, images: files.size, dropped };
}

const posts = await listPosts();
console.log(`${USERNAME}: 공개 글 ${posts.length}개`);
for (const { url_slug } of posts) {
	const result = await importPost(await readPost(url_slug));
	const note = result.skipped
		? '건너뜀 (이미 있음)'
		: `이미지 ${result.images}개${result.dropped ? `, 깨진 이미지 ${result.dropped}줄 삭제` : ''}`;
	console.log(`  ${result.slug.padEnd(32)} ${note}`);
}
