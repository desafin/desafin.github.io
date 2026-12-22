---
title: 암실 (amsil)
summary: 카메라 RAW 사진을 한꺼번에 보정해 용량이 작은 HEIF로 내보내는 사진 현상 프로그램
icon: ./images/icon.svg
cover: ./images/workspace.jpg
coverAlt: "암실의 작업 화면: 왼쪽에 사진 목록, 가운데에 미리보기, 오른쪽에 프리셋과 보정 패널"
platforms: [Linux]
stack: [Rust, egui, libheif, ONNX Runtime]
license: GPL-3.0-or-later
repo: https://github.com/desafin/amsil
download: https://github.com/desafin/amsil/releases
order: 2
---

카메라 RAW 사진을 한꺼번에 보정해 용량이 작은 HEIF(HEVC 10-bit)로 내보내는 Linux용 사진 현상 프로그램입니다. 사진 원본은 바꾸지 않고, 보정 내용은 프로젝트 파일에 저장합니다.

## 주요 기능

- **작은 결과물.** 테스트에서 2,400만 화소 사진 309장(RAW 11GB)을 HEIF 약 840MB로 내보냈습니다.
- **빠른 일괄 처리.** CPU 코어를 활용해 여러 장을 처리하고, 메모리에 따라 동시 작업 수를 조절합니다. 명령행으로 폴더 전체를 변환할 수도 있습니다.
- **간편한 보정.** 프리셋과 전후 비교를 제공하고, 사진 종류에 맞는 프리셋을 추천합니다. 프리셋은 TOML 파일 하나라 직접 만들 수 있습니다.
- **RAW 선명도.** 캡처 샤픈으로 카메라 JPEG만큼의 세부를 살립니다.
- **로컬 AI.** 프리셋 추천, 노이즈 제거, 마스크, 피부 보정은 내려받은 모델을 이 컴퓨터에서 실행합니다. 사진은 외부로 전송되지 않습니다.

## 구현 노트

### 캡처 샤픈

RAW는 원래 카메라 JPEG보다 무릅니다. 렌즈와 센서 앞의 필터가 빛을 조금씩 퍼뜨리기 때문이고, 카메라는 JPEG를 만들 때 이것을 샤픈으로 되돌립니다. 암실은 RAW를 읽을 때 같은 일을 합니다. RawTherapee의 Capture Sharpening을 옮긴 것으로, 밝기의 흐림을 되돌리고(Richardson–Lucy 디컨볼루션) 경계가 뚜렷한 곳에만 섞습니다.

기본값은 사진 다섯 장을 카메라 JPEG와 견줘 정했습니다. 품질 55로 압축한 결과의 세부가 카메라 JPEG와 비슷하고, 용량은 10%쯤 늡니다. 이때 쓴 측정 도구는 저장소에 들어 있어서, 그림을 바꾸는 코드를 고친 뒤 다시 돌려 결과가 어떻게 달라졌는지 숫자로 확인할 수 있습니다.

### 디모자익

RCD 디모자익을 Rust로 옮겼습니다. 옮긴 코드가 원본과 같은 결과를 내는지는 원본 C 구현으로 만든 정답지와 비교해 테스트합니다.

### 16MB 규칙

영상 데이터가 16MB를 넘는 HEIF 파일은 열지 못하는 뷰어(libde265 기반)가 있습니다. 그래서 16MB를 넘으면 품질을 10씩 낮춰 다시 인코딩하고, 낮췄다는 것을 알립니다.

### AI 모델

AI 기능 네 가지는 모두 공개된 모델을 그대로 씁니다. 새로 학습시킨 모델은 없습니다. 모델이 없으면 그 기능만 꺼지고 나머지는 그대로 동작합니다.

| 기능 | 모델 | 만든 곳 | 라이선스 |
|---|---|---|---|
| 노이즈 제거 | RawNIND UtNet2 | Benoit Brummer (UCLouvain) | GPL-3.0 |
| 마스크 | Segment Anything 2.1 (Hiera Small) | Meta | Apache-2.0 |
| 프리셋 추천 | CLIP ViT-B/32 | OpenAI | MIT |
| 피부 보정 | MediaPipe selfie multiclass | Google | Apache-2.0 |

## 지원 환경

64비트 Linux용이며 Ubuntu 24.04 이상 또는 비슷한 시기의 배포판을 권장합니다. Windows와 macOS는 지원하지 않습니다.

## 더 보기

- [사용 안내](https://github.com/desafin/amsil/blob/main/docs/ko/index.md)
- [선명도와 노이즈](https://github.com/desafin/amsil/blob/main/docs/ko/sharpen-denoise.md)
- [AI 모델과 출처](https://github.com/desafin/amsil/blob/main/docs/ko/ai-models.md)
