---
title: "인간의 패배,기계의 승리 MNIST 프로젝트"
description: "MNIST 데이터셋 훈련은 AI의 hello world라고 불릴만큼 굉장히 자료도많고 편하게 훈련할수있었다 여기서 더 나아가 OPENCV라이브러리를 이용해 실제로 이미지를 로드하여 클래스별로 확률을 계산하고 가장높은 확률추정을 화면에 프린팅하는 코드…"
pubDate: 2024-03-29T04:08:20.465Z
cover: "./images/01.jpg"
velogSlug: "인간의-패배기계의-승리-MNIST-프로젝트-dxkpx8hm"
project:
  name: "MNIST 손글씨 숫자 인식"
  summary: "MNIST로 학습시킨 CNN에 숫자 그림을 넣어, 가장 확률이 높은 숫자를 화면에 보여 주는 프로그램"
  stack: ["PyTorch", "OpenCV"]
  order: 4
---

# PPT

![](./images/01.jpg)
![](./images/02.jpg)![](./images/03.jpg)
![](./images/04.jpg)
![](./images/05.jpg)
![](./images/06.jpg)
![](./images/07.jpg)
![](./images/08.jpg)
![](./images/09.jpg)
![](./images/10.jpg)![](./images/11.jpg)

![](./images/12.jpg)
![](./images/13.jpg)
![](./images/14.jpg)
![](./images/15.jpg)
![](./images/16.jpg)
![](./images/17.jpg)
# 파이썬 코드
MNIST 데이터셋 훈련은 AI의 hello world라고 불릴만큼

굉장히 자료도많고

편하게 훈련할수있었다

 

여기서 더 나아가 OPENCV라이브러리를 이용해 실제로 이미지를 로드하여 클래스별로 확률을 계산하고
가장높은 확률추정을 화면에 프린팅하는 코드를 작성해 보았다

```python
#필요한 패키지들을 임포트한다

import torch
from PIL import Image
from torchvision import transforms
import os
import cv2
```

이부분은 모델을 선언하고 초기화한다음에 훈련한 모델의 가중치를 대입하는 부분이다

forward 함수에대해선 내가 아직 딥러닝에대한 지식이 부족하기때문에

나중에 공부하는대로 포워드 함수의 역할에 대해서 포스팅 할예정이다
```python
# 모델을 선언하고 이미 훈련한  pth모델의 가중치를 대입하면
#훈련한 모델과 같아진다
class CNN(torch.nn.Module):

    def __init__(self):
        super(CNN, self).__init__()
        # 첫번째층
        # ImgIn shape=(?, 28, 28, 1)
        #    Conv     -> (?, 28, 28, 32)
        #    Pool     -> (?, 14, 14, 32)
        self.layer1 = torch.nn.Sequential(
            torch.nn.Conv2d(1, 32, kernel_size=3, stride=1, padding=1),
            torch.nn.ReLU(),
            torch.nn.MaxPool2d(kernel_size=2, stride=2))

        # 두번째층
        # ImgIn shape=(?, 14, 14, 32)
        #    Conv      ->(?, 14, 14, 64)
        #    Pool      ->(?, 7, 7, 64)
        self.layer2 = torch.nn.Sequential(
            torch.nn.Conv2d(32, 64, kernel_size=3, stride=1, padding=1),
            torch.nn.ReLU(),
            torch.nn.MaxPool2d(kernel_size=2, stride=2))

        # 전결합층 7x7x64 inputs -> 10 outputs
        self.fc = torch.nn.Linear(7 * 7 * 64, 10, bias=True)

        # 전결합층 한정으로 가중치 초기화
        torch.nn.init.xavier_uniform_(self.fc.weight)

	#여기에 대한 지식 아직 부족함
    def forward(self, x):
        out = self.layer1(x)
        out = self.layer2(out)
        out = out.view(out.size(0), -1)
        out = self.fc(out)
        return out

# 모델 클래스 정의 후에 모델 인스턴스 생성
model = CNN()

# 모델 불러오기 (경로에 있는 모델 파일의 경로를 지정하세요)
model_path = 'your_model.pth'  # 모델 파일의 경로
model.load_state_dict(torch.load(model_path))
```

 

모델을 gpu로 로드하고

평가 모드로 설정한다

평가 모드란 

모델의 내부 상태가 변경되지 않게한다

모델의 가중치 및 상태를 고정시켜서 추론을 잘할수있게 만들어준다

```python
# 모델을 GPU로 이동 (필요한 경우)
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

# 모델을 평가 모드로 설정
model.eval()
```
디렉토리의 이미지를 순차적으로 가져온다
```python
# 이미지 파일이 있는 디렉토리 경로를 지정합니다.
image_dir = 'testing_img'  # 이미지 파일이 있는 디렉토리 경로를 지정

# 디렉토리 내의 모든 이미지 파일을 가져옵니다.
image_files = [os.path.join(image_dir, filename) for filename in os.listdir(image_dir) if filename.endswith('.jpg')]
```
이미지를 불러와 파이토치 텐서로 변환해야만 입력으로 받을수있다
```python
# 이미지를 불러와서 PyTorch 텐서로 변환합니다.
transform = transforms.Compose([transforms.Grayscale(num_output_channels=1),  # 이미지를 흑백으로 변환
                                transforms.ToTensor(),  # PyTorch 텐서로 변환
                                transforms.Normalize((0.5,), (0.5,))])  # 정규화
```


```python
# 각 이미지 파일에 대해 추론을 수행하면서 이미지를 크게 표시
for image_file in image_files:
    image = Image.open(image_file).convert('L')  # 흑백으로 변환
    image = transform(image).unsqueeze(0).to(device)  # 배치 차원 추가 및 GPU로 이동

    # 이미지를 모델에 전달하여 추론
    output = model(image)
    
    # soft max함수 마지막 레이어 가중치를 0~1사이의 실수값으로 만들어 확률로 만들어준다
    probabilities = torch.softmax(output, dim=1)  # 확률 분포 계산
    
    predicted_label = torch.argmax(output, 1).item()  # 가장 높은 확률을 가진 클래스=가장값이 크다

    # 이미지를 OpenCV를 사용하여 크게 표시하고 클래스별 확률을 표시합니다.
    img = cv2.imread(image_file)#이미지 로드
    img = cv2.resize(img, (400, 400))  # 이미지 크기 조정
    cv2.putText(img, f"Predicted Label: {predicted_label}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
	#이미지의 텍스트 삽입

    # 결과 이미지에 확률 정보 표시
    for i in range(probabilities.shape[1]):
        class_prob = probabilities[0, i].item()#class_prob#class_prob변수에 클래스 i에 대한 확률값을 대입 
        cv2.putText(img, f"Class {i}: {class_prob:.4f}", (10, 70 + i * 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255),
                    2)
        #부동소수점 4번째자리까지 표현해서 텍스트로 삽입
```
 ```python
    # 결과 이미지를 저장할 경로 및 파일 이름 생성
    output_path = "output_images/"
    output_filename = f"{output_path}{len(os.listdir(output_path))}.png"

    # 이미지 저장
    cv2.imwrite(output_filename, img)

    # 결과 이미지를 화면에 표시
    cv2.imshow(f"Image: {image_file}", img)

    # 입력을 기다린다
    cv2.waitKey(0)

# 모든창 닫기
cv2.destroyAllWindows()
```

# 결과 이미지
![](./images/18.png)


![](./images/19.png)

![](./images/20.png)

![](./images/21.png)
![](./images/22.png)

![](./images/23.png)
![](./images/24.png)
![](./images/25.png)
![](./images/26.png)
![](./images/27.png)

# 깃허브
https://github.com/desafin/mnist_test.git
코드는 깃허브에서 확인할 수 있습니다.

# 참고자료
 
https://wikidocs.net/63618
모델생성은 이 링크 내용을 참고하였습니다
