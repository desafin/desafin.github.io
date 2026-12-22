---
title: refdesk
summary: 큰 기술 PDF와 Markdown 문서 여러 개를 나란히 읽고 비교하는 데스크톱 뷰어
icon: ./images/icon.svg
cover: ./images/overview.png
coverAlt: 문서 두 개를 나란히 띄운 refdesk 창
platforms: [Linux, Windows]
stack: [Rust, MuPDF, egui]
license: AGPL-3.0-or-later
repo: https://github.com/desafin/refdesk
download: https://github.com/desafin/refdesk/releases
order: 1
---

큰 기술 PDF와 Markdown 문서 여러 개를 나란히 읽고 비교하는 Linux·Windows용 데스크톱 뷰어입니다. Rust, MuPDF, egui로 만들었습니다.

## 주요 기능

### 여러 문서를 오가며 읽기

탭, 분할, 여러 창으로 문서를 띄웁니다. 세션과 문서마다 읽던 자리를 복원합니다.

링크 위에 포인터를 두면 목적지가 팝업으로 보이고, 핀을 누르면 그 미리보기를 남겨 둘 수 있습니다. 링크를 따라간 뒤에는 `Alt+←`로 원래 자리에 돌아옵니다.

![고정해 둔 링크 미리보기](./images/link-preview.png)

### 버전 비교

같은 문서의 두 판을 나란히 놓고 변경을 절별로 보여 줍니다. 쪽이 아니라 글을 따라 맞추기 때문에, 내용이 늘어 쪽이 밀려도 대응하는 곳끼리 맞습니다.

![한 문서의 두 판을 비교한 화면과 변경 목록](./images/compare.png)

### 열린 모든 문서에서 찾기

한 문서 안에서도, 열린 모든 문서에서 한꺼번에도 찾습니다. 열린 모든 문서의 결과는 사이드바에 나옵니다.

![열린 모든 문서에서 찾은 결과](./images/find-all.png)

### 읽으며 번역

포인터 아래의 단어나 끌어서 선택한 글을 번역합니다. 번역은 Ollama, OpenAI 호환 서비스, 또는 프로그램 안에서 돌리는 내장 엔진에 맡깁니다. 프로젝트에서는 문서를 백그라운드에서 미리 번역해 둘 수 있습니다.

![선택한 문장과 그 번역](./images/translate-selection.png)

### 프로젝트와 표시

관련 문서를 프로젝트로 모으고, 책갈피·마크·메모 달린 하이라이트를 남깁니다. 표시는 PDF 밖에 저장하므로 원본 파일은 바뀌지 않습니다.

![하이라이트와 표시 보기](./images/marks.png)

### Markdown 문서

`.md` 파일도 목차·링크·그림이 있는 쪽으로 열고, 위의 기능이 모두 동작합니다.

## 구조

코드는 두 크레이트로 나뉩니다. `refdesk-core`는 문서를 다루는 라이브러리이고, `refdesk`는 화면을 그리는 실행 파일입니다. 아키텍처 문서에 모든 변경이 지켜야 하는 규칙을 정해 두었는데, 그 가운데 몇 가지입니다.

- **UI 스레드는 멈추지 않는다.** UI 스레드는 MuPDF를 부르지 않고, 기다리는 호출도 하지 않습니다. 문서마다 워커 스레드 하나가 MuPDF 문서를 맡습니다.
- **늦게 온 결과는 버린다.** 워커가 만든 결과에는 문서 세대 번호가 붙고, 현재 세대와 다르면 버립니다.
- **판단 로직은 core에 둔다.** 히스토리 규칙, 목적지 해석, 배치 계산, 검색 정규화, 비교는 core에 두고 단위 테스트합니다. core는 egui에 의존하지 않고, app은 그리기와 입력 연결만 합니다.
- **외부 라이브러리는 한 곳에서만 만난다.** `mupdf` 크레이트를 가져다 쓰는 파일은 하나뿐입니다. 운영체제마다 다른 코드도 `platform` 모듈 안에만 둡니다.
- **사용자 자료를 잃지 않는다.** 자료 파일은 임시 파일에 쓴 뒤 이름을 바꿉니다. 읽기에 실패하면 기본값으로 뜨고 원본은 `.bad`로 남깁니다.

## 지원 환경과 한계

- 64비트 Linux(Ubuntu 24.04 이상, GNOME Wayland에서 확인)와 Windows 11, Windows 10 22H2. ARM64는 지원하지 않습니다.
- 비교는 텍스트 기반이라 그림 안의 변경은 찾지 못합니다.
- 내장 번역 엔진은 AVX2를 지원하는 프로세서가 있어야 합니다.
- 문서 편집과 인쇄, 단축키 변경은 지원하지 않습니다.

## 더 보기

- [사용 안내](https://github.com/desafin/refdesk/blob/main/docs/guide/ko/index.md)
- [아키텍처 문서](https://github.com/desafin/refdesk/blob/main/docs/ARCHITECTURE.md)
- [변경 기록](https://github.com/desafin/refdesk/blob/main/CHANGELOG.md)
