// @ts-check
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';
import { demoteHeadings } from './src/lib/demote-headings.mjs';

export default defineConfig({
	site: 'https://desafin.github.io',
	integrations: [sitemap()],
	markdown: {
		// Velog 에서 옮긴 글이 그때와 같게 보이도록: 줄바꿈은 그대로 줄바꿈이고(remark-breaks),
		// 물결표 하나(0~1)는 취소선이 아니며, 따옴표와 줄표를 다른 글자로 바꾸지 않는다.
		processor: unified({
			gfm: false,
			smartypants: false,
			remarkPlugins: [[remarkGfm, { singleTilde: false }], remarkBreaks],
			rehypePlugins: [demoteHeadings],
		}),
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark-dimmed' },
		},
	},
});
