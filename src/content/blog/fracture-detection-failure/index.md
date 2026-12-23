---
title: "골절 데이터셋을 이용한 객체 검출 모델 생성 실패 과정"
description: "최근 캐글(Kaggle)에서 골절 데이터셋을 발견하여, 골절 부분을 객체 검출(Object Detection)하는 모델을 제작해 보기로 결정하였다. 캐글에서 골절 데이터셋을 다운로드 받을수있다. 하지만 데이터셋에 골절 이미지만 존재할뿐 어노테이션 정…"
pubDate: 2024-06-17T01:17:04.408Z
cover: "./images/02.png"
velogSlug: "골절-데이터셋을-이용한-객체-검출-모델-생성-실패-과정"
project:
  name: "골절 검출 모델 (실패 기록)"
  summary: "캐글의 골절 X선 사진에 CVAT으로 직접 위치를 표시해 객체 검출 모델을 학습시키려 한 과정과, 학습이 되지 않은 원인을 짚어 본 기록"
  stack: ["PyTorch", "CVAT", "COCO"]
  order: 5
---

# 프로젝트 개요
최근 캐글(Kaggle)에서 골절 데이터셋을 발견하여, 골절 부분을 객체 검출(Object Detection)하는 모델을 제작해 보기로 결정하였다.



# 데이터셋 준비
캐글에서 골절 데이터셋을 다운로드 받을수있다.
>https://www.kaggle.com/datasets/pkdarabi/bone-break-classification-image-dataset

![](./images/01.png)

하지만 데이터셋에 골절 이미지만 존재할뿐 어노테이션 정보가없기때문에 
데이터 전처리 과정이 필요했다. 



# CVAT을 이용한 데이터 전처리
다운로드한 데이터를 CVAT(Computer Vision Annotation Tool)를 이용하여 COCO 데이터셋 형식으로 내보내기(Export)하였다. COCO 데이터셋 형식은 객체 검출 모델 학습에 자주 사용되는 형식으로, 이미지와 어노테이션 정보를 포함하고 있다.
사실 coco dataset형식으로 export한것에 대한 큰이유는 없다
일반적으로 많이 사용하는 형식이라서 레퍼런스를 구하기 쉬울것같아 선택하였다
![](./images/02.png)

데이터 어노테이션 끝낸뒤 export하면 다음과 같은 형식의 json파일이 생성된다
```json
{
    "image": {
        "id": 988,
        "width": 195,
        "height": 493,
        "file_name": "xray-wrist-greenstick-fracture-radius-260nw-1283756848_jpg.rf.12933164c5a5b2311333def69313ab8a.jpg",
        "license": 0,
        "flickr_url": "",
        "coco_url": "",
        "date_captured": 0
    },
    "annotations": [
        {
            "id": 1,
            "image_id": 1,
            "category_id": 1,
            "segmentation": [],
            "area": 430.7680000000001,
            "bbox": [24.63, 121.05, 17.44, 24.7],
            "iscrowd": 0,
            "attributes": {
                "occluded": false,
                "rotation": 0.0
            }
        }
    ]
}
```

# 모델 학습
PyTorch를 이용하여 객체 검출 모델을 학습시키려고 시도하였다. COCO 데이터셋 형식으로 내보낸 데이터를 사용하여 모델을 학습시키는 과정에서 여러 가지 문제를 겪었다.

# 문제점 및 해결 시도
모델 학습 중에 만난 문제들은 다음과 같다
## 골절인지 아닌지 분류가 어려운 데이터(의학에 대한 도메인 지식부족)
>![](./images/03.png)
다음과 같이 의학적 정보가 전무한 사람들이 봐도 골절임을 알수있는 데이터셋도 존재했지만 사실 대부분의 데이터셋은 비전문가가 골절인지 아닌지 판단이 애매한  데이터셋이 거의 대부분이였다
![](./images/04.png)
잘못된 데이터 어노테이션 잘못된 학습을 하게만들기때문에 모델의 성능을 위해서는 정확한 데이터셋과 많은 양의 데이터셋이 필요하지만 이런부분에서 한계를 느꼈다
의학적 지식은 짧은 시간동안 익힐수있는 쉬운지식이 아니기때문에 우회적인 방법을 사용하였다
### 해결방안
의학 지식을 직접배운다= 현실적으로 불가능
의학 지식을 가진사람들에게 높은비용을 제공하고 데이터 어노테이션 요청한다=불가능
결국 비전문가 라도 골절인지 아닌지 판단할수있는 확실한 데이터만 가지고 훈련시키기로 타협하였다

## 어노테이션이 되어있지않은 데이터셋이 있을경우 학습이 제대로 이뤄지지않는 문제
이부분은 사실 정확한 에러발생이유는 모르는 상태이다
```python
# 객체가 없는 이미지는 건너뜁니다
        valid_indices = [idx for idx, target in enumerate(annotations) if len(target['boxes']) > 0]
        if not valid_indices:
            continue
```
코드레벨에서 객체가없는 이미지는 건너뛰도록 수정했을경우 학습이 진행된다

## 다양한 옵티마이저와 스케쥴러 시도
```python
# parameters
params = [p for p in model.parameters() if p.requires_grad]
optimizer = torch.optim.SGD(params, lr=0.01, momentum=0.9, weight_decay=0.0001)# 실패
optimizer = torch.optim.AdamW(params, lr=0.0001, weight_decay=0.0001)#실패
optimizer = torch.optim.RMSprop(params, lr=0.001, weight_decay=0.0001, momentum=0.9)#실패
optimizer = torch.optim.Adagrad(params, lr=0.01, weight_decay=0.0001)#값 너무튐
optimizer = torch.optim.Adamax(params, lr=0.002, weight_decay=0.0001)
optimizer = torch.optim.NAdam(params, lr=0.0001, weight_decay=0.0001)실패

# #스케쥴러 시도
# optimizer = torch.optim.SGD(params, lr=0.01, momentum=0.9, weight_decay=0.0001)
# scheduler = torch.optim.lr_scheduler.StepLR(optimizer, step_size=10, gamma=0.1)

optimizer = torch.optim.Adadelta(params, lr=1.0, weight_decay=0.0001)

```
위와같이 파이토치에서 제공하는 옵티마이저를 바꿔가면서 여러번 시도했지만 전부다 실패했다
```python
Epoch: 4, Iteration: 14/31, Loss: 6.3483171463012695
Epoch: 4, Iteration: 15/31, Loss: 7.547867298126221
Epoch: 4, Iteration: 16/31, Loss: 10.215076446533203
Epoch: 4, Iteration: 17/31, Loss: 2.451026439666748
Epoch: 4, Iteration: 18/31, Loss: 8.480670928955078
Epoch: 4, Iteration: 19/31, Loss: 0.37167686223983765
Epoch: 4, Iteration: 20/31, Loss: 5.968822956085205
Epoch: 4, Iteration: 21/31, Loss: 2.403277635574341
Epoch: 4, Iteration: 22/31, Loss: 3.053104877471924
Epoch: 4, Iteration: 23/31, Loss: 5.651126384735107
Epoch: 4, Iteration: 24/31, Loss: 0.42452988028526306
Epoch: 4, Iteration: 25/31, Loss: 14.21874713897705
Epoch: 4, Iteration: 26/31, Loss: 4.265629291534424
Epoch: 4, Iteration: 27/31, Loss: 1.4360427856445312
Epoch: 4, Iteration: 28/31, Loss: 3.660212278366089
Epoch: 4, Iteration: 29/31, Loss: 1.171691656112671
Epoch: 4, Iteration: 30/31, Loss: 6.038414478302002
Epoch: 4, Iteration: 31/31, Loss: 9.266331672668457
Epoch: 5, Iteration: 1/31, Loss: 4.318889141082764
Epoch: 5, Iteration: 2/31, Loss: 6.909952640533447
Epoch: 5, Iteration: 3/31, Loss: 4.554620742797852
Epoch: 5, Iteration: 4/31, Loss: 2.9093265533447266
Epoch: 5, Iteration: 5/31, Loss: 4.119473457336426
Epoch: 5, Iteration: 6/31, Loss: 5.476296901702881
Epoch: 5, Iteration: 7/31, Loss: 3.8431344032287598
Epoch: 5, Iteration: 8/31, Loss: 11.892156600952148
Epoch: 5, Iteration: 9/31, Loss: 0.7171805500984192
```
손실함수값이 내려가야지 학습이 정상적으로 이뤄지는것일텐데 계속 값이 튀고있다


# 다음에 시도해볼 방법
- 다른 옵티마이저가 존재하는지 더 찾아본다
- 데이터 셋 자체에 문제가있을 가능성이 존재하지않을까? 데이터 셋의 양을 100 장 정도로 줄이고 테스트 모델을 생성해봐야할듯하다
- COCO데이터 셋 형식에 대한 지식부족 내가 잘못된 데이터어노테이션을 진행했을 가능성이있다
- 다른 백본(다른 모델에서 전이학습) 레이어 추가 등 시도
- 좀더 간단한 모델로도 충분히 구현 할수있지않을까  너무 모델이 복잡하여 학습이 잘 이뤄지지않을 가능성도있다.
