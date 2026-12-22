---
title: "모델훈련을 함수화 하여 코드의 재사용성 높이기"
description: "총 7만개의 데이터셋을 제공한다 model: DNN모델 earlystop 조기 종료를 위해 얼마의 에폭까지 검증용 데이터 셋에 대한 손실함수가 낮아지지않을경우 조기종료를 할지의 파라미터값 nepochs: 최대 에폭 progressinterval 진행…"
pubDate: 2024-05-03T08:10:45.967Z
series: "처음시작하는 딥러닝과 파이토치 정리"
cover: "./images/01.png"
velogSlug: "모델훈련을-함수화-하여-코드의-재사용성-높이기"
---

# MNIST 숫자인식 데이터셋을 이용하여 구현
## 필요한 라이브러리를 임포트
```python
import torch
import torch.nn as nn
from torch.utils.data import DataLoader,Subset
from torchvision import datasets, transforms
from sklearn.model_selection import train_test_split
import numpy as np
import matplotlib.pyplot as plt
from copy import deepcopy# 깊은복사에서 필요한 라이브러리이다(아나콘다 기본제공)
```

 ## 토치비전에서 제공하는 데이터셋을 다운로드
```python
#데이터를 토치비전에서 다운받는다
train_rawdata= datasets.MNIST(root='mnist_data', train=True, download=True, transform=transforms.ToTensor())
#테스트 데이터 셋을 다운
test_datase= datasets.MNIST(root='mnist_data', train=False, download=True, transform=transforms.ToTensor())
#트레이닝 데이터셋의 갯수를 출력하기
print('Number of training images: ', len(train_rawdata))
#테스트 데이터셋의 갯수를 출력하기
print('Number of test images: ', len(test_datase))
```
### 출력
```python
Number of training images:  60000
Number of test images:  10000
```
- 총 7만개의 데이터셋을 제공한다

## 데이터셋을 훈련과 검증용으로 8:2 비율로 분리하기
```
VALIDATION_RATE= 0.2 #비율을 20퍼로 설정
train_indices, val_indices,_,_= train_test_split(range(len(train_rawdata)),#인덱스 번호
                                                 train_rawdata.targets,stratify=train_rawdata.targets, #균등분포
                                                 test_size=VALIDATION_RATE
                                                 )
#torch.utils.data.Subset을 이용하여 트레이닝 데이터셋과 벨리데이션 데이터셋을 나눈다
train_dataset= Subset(train_rawdata, train_indices)
val_dataset= Subset(train_rawdata, val_indices)
#데이터 사이즈를 확인
print('Number of training images: ', len(train_dataset))
print('Number of validation images: ', len(val_dataset))
print('Number of test images: ', len(test_datase))
```
### 출력
```python
Number of training images:  48000
Number of validation images:  12000
Number of test images:  10000
```

## 미니배치 생성
```python
#미니 배치를 만든다
BATCH_SIZE= 128
train_loader= DataLoader(train_dataset, batch_size=BATCH_SIZE, shuffle=True)
val_loader= DataLoader(val_dataset, batch_size=BATCH_SIZE, shuffle=True)
test_loader= DataLoader(test_datase, batch_size=BATCH_SIZE, shuffle=False)
```

## 미니 배치 시각화
```python
#미니 배치 하나만 가져와서 이미지 시각화
train_batches= iter(train_loader)
plt.figure(figsize=(10,12))
X_train, y_train= next(iter(train_batches))
print(X_train.shape, y_train.shape)
print(X_train.size(0))```
print(X_train.view(X_train.size(0),-1).shape)
for index in range(100):
    plt.subplot(10, 10, index+1)
    plt.axis('off')
    plt.imshow(X_train[index,:,:,:].numpy().reshape(28,28), cmap='gray')#28*28픽셀의 데이터이다
    plt.title('Class: '+str(y_train[index].item()))
plt.subplots_adjust(hspace=0.5, wspace=0.5) #간격조정
#창을 보인다
plt.show()
```
![](./images/01.png)

## 모델 클래스 구현
```python
#모델을 정의한다
class Model(nn.Module):
    def __init__(self,input_dim, output_dim):
        super().__init__()
        self.linear_layer= nn.Sequential(
            nn.Linear(input_dim, 256),
            nn.ReLU(),
            nn.Linear(256, 256),
            nn.ReLU(),
            nn.Linear(256, 128),
            nn.ReLU(),
            nn.Linear(128, output_dim),
            nn.LogSoftmax(dim=1)
        )
    def forward(self, x):
        y=self.linear_layer(x)
        return y
```

## 모델 클래스 사용
```python
#미니 배치사이즈 128
minibatch_size= 128
input_dim= 28*28
output_dim= 10
model= Model(input_dim, output_dim)
#손실함수를 정의한다
loss_function= nn.NLLLoss()# 로그소프트 맥스 함수이기때문에 nn.NLL로스를 사용한다
#옵티마이저를 정의한다
optimizer= torch.optim.Adam(model.parameters())#아담은 러닝레이트가 필요없다
```

## 모델을 훈련시키는 함수 구현
> ### 트레이닝 코드 매개변수에 대한 설명
- model: DNN모델
- early_stop 조기 종료를 위해 얼마의 에폭까지 검증용 데이터 셋에 대한 손실함수가 낮아지지않을경우 조기종료를 할지의 파라미터값
- n_epochs: 최대 에폭
- progress_interval 진행상황을 얼마의 에폭마다 출력할지에 대한 파라미터
### 28*28 2차원 데이터이기때문에 데이터를 1차원으로 펴주는 과정이 필요하다
- x_minibatch.size(0):128
  - 텐서의 0번째 차원의 크기는 128 즉 배치는 128을 의미한다
- x_minibatch.shape:[128,1,28,28]
  - x_minibatch의 모양을 출력 4차원 텐서
- x_minibatch.view(x_minibatch.size(0),-1).shape:[128,784]
  - x_minibatch의 모양을 변경 배치 크기 128은 유지하고 -1옵션은 나머지차원은 자동으로 계산하도록 하게한다
  - [128,784]의 모양으로 바꾼다
```python
def train_model(model,early_stop,n_epochs,progress_interval):
    train_losses,vaild_losses,lowest_loss= list(),list(),np.inf
    lowest_epoch=0
    for epoch in range(n_epochs):
        train_loss,valid_loss= 0,0
        #모델 훈련
        model.train()
        for x_minibatch, y_minibatch in train_batches:
            y_minibatch_pred= model(x_minibatch.view(x_minibatch.size(0), -1))
            loss= loss_function(y_minibatch_pred, y_minibatch)
            optimizer.zero_grad()#오차 역전파 수행
            loss.backward()
            optimizer.step()
            train_loss+= loss.item()
        train_loss= train_loss/len(train_batches)# 평균오차값을 구하는 부분
        train_losses.append(train_loss)
        #평균오차값을 리스트에 추가
        #모델 검증
        model.eval()# 오차역전파 차단
        with (torch.no_grad()):
            for x_minibatch, y_minibatch in val_loader: #검증데이터셋을 미니배치에 넣는다
                y_minibatch_pred= model(x_minibatch.view(x_minibatch.size(0), -1))
                loss= loss_function(y_minibatch_pred, y_minibatch)
                valid_loss+= loss.item()
        vaild_loss=valid_loss/len(val_loader)
        vaild_losses.append(vaild_loss)
        if vaild_losses[-1]<lowest_loss:# 손실함수 평균이 더 낮다면
            lowest_loss=vaild_losses[-1]
            lowest_epoch=epoch
            best_model=deepcopy(model.state_dict())#더 좋은 모델을 복사한다
        else:#조기종료 분기
            if early_stop > 0 and lowest_epoch + early_stop<epoch:
                print('Early stopping at epoch', epoch)
                break
        if (epoch % progress_interval)==0:# 몇번의 에폭마다 loss를 출력할지 결정
            print(train_losses[-1],vaild_losses[-1],lowest_loss,lowest_epoch,epoch)
    model.load_state_dict(best_model)# 베스트 모델의 가중치를 가져와서
    return model,lowest_loss,train_losses,vaild_losses# 리턴한다
```

## 훈련실행
```python
#훈련실행
nb_epochs= 1000000
progress_interval= 1
early_stop= 100
model,lowest_loss,train_losses,valid_losses= train_model(model,early_stop,nb_epochs,progress_interval)
```
### 결과
```
0.0 0.183834202983912 0.18369389598832486 105 202
0.0 0.18382903767075945 0.18369389598832486 105 203
0.0 0.18389633305846376 0.18369389598832486 105 204
0.0 0.18388410261336793 0.18369389598832486 105 205
Early stopping at epoch 206
```
