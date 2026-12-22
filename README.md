# desafin.github.io

프로젝트와 공부한 글을 모아 둔 개인 사이트. [Astro](https://astro.build)로 만들고 GitHub Pages에 올린다.
외부 서버나 서비스에 기대지 않는다: 글꼴, 이미지, 검색 색인이 모두 이 저장소 안에 있다.

## 실행

Node 22.12 이상이 필요하다.

```sh
npm install
npm run dev       # 고치면서 보기: http://localhost:4321 (검색창은 나오지 않는다)
npm run build     # dist/ 에 사이트와 검색 색인을 만든다
npm run preview   # 빌드한 결과 보기
```

## 글 쓰기

`src/content/blog/<주소>/index.md` 를 만든다. `<주소>` 가 글의 주소(`/blog/<주소>/`)가 된다.

```md
---
title: "글 제목"
pubDate: 2026-12-23
description: "검색 엔진과 링크 미리보기에 보일 한두 문장"   # 없어도 된다
series: "시리즈 이름"                                    # 없어도 된다. 이름이 같은 글끼리 묶인다
tags: ["태그"]                                           # 없어도 된다
cover: ./images/cover.png                                # 없어도 된다. 링크 미리보기 그림
---

본문은 Markdown 으로 쓴다. 그림은 같은 폴더에 두고 ![설명](./images/그림.png) 로 넣는다.
```

- 줄을 바꾸면 화면에서도 줄이 바뀐다 (Velog 와 같다).
- 본문의 소제목은 `#` 나 `##` 어느 것으로 시작해도 된다.

## 프로젝트 추가

`src/content/projects/<주소>/index.md` 를 만든다. 항목은 `src/content.config.ts` 의 `projects` 에 있고,
`refdesk` 와 `amsil` 을 본보기로 삼으면 된다. `order` 가 작은 것이 먼저 나온다.

## 배포

`main` 브랜치에 push 하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 GitHub Pages 에 올린다.
저장소의 **Settings ▸ Pages ▸ Source** 가 **GitHub Actions** 여야 한다.

## Velog 에서 가져오기

```sh
node scripts/import-velog.mjs           # 새 글만 가져온다
node scripts/import-velog.mjs --force   # 모두 다시 가져온다 (직접 고친 내용은 사라진다)
```
