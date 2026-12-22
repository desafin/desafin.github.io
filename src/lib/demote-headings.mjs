/**
 * 본문에 h1(`# 제목`)이 있으면 모든 제목을 한 단계씩 내린다.
 * 페이지의 h1 은 글 제목 하나뿐이어야 하는데, 옮겨 온 글은 본문의 소제목을 `#` 로 썼다.
 */
export function demoteHeadings() {
	return (tree) => {
		const headings = [];
		const walk = (node) => {
			if (node.type === 'element' && /^h[1-6]$/.test(node.tagName)) headings.push(node);
			node.children?.forEach(walk);
		};
		walk(tree);
		if (!headings.some((heading) => heading.tagName === 'h1')) return;
		for (const heading of headings) {
			heading.tagName = `h${Math.min(6, Number(heading.tagName[1]) + 1)}`;
		}
	};
}
