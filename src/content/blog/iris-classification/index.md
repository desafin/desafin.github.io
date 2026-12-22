---
title: "Iris Classfication 모델 Pytorch로 생성하기"
description: "스탠다드 스케일러를 사용하는 이유? 데이터셋과 모델을 둘다 GPU에 올려야 쿠다 가속을 사용할수있다 이유는 모르겠지만 모델 초기화가 잘 이루어지지않는다 개선할 방법을 찾아야할듯하다 OPENCV라이브러리를 이용하여 붓꽃을 실제로 분류해보자"
pubDate: 2024-04-29T08:14:09.650Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "Iris-Classfication-모델-Pytorch로-생성하기"
---

# 필요한 라이브러리 임포트
```python
import torch
import torch.nn as nn
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
```

# sklrarn 에서 iris 데이터셋 불러오기
```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
```

# 데이터를 학습용과 테스트 용으로 분리
```python
#test_size 0.2 즉 트레이닝에 80퍼 검증에 20퍼로 나눠지게된다
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
std_scaler = StandardScaler()
std_scaler.fit(X_train)  # 학습 데이터를 기준으로 표준화 파라미터를 계산
X_train_tensor = torch.from_numpy(std_scaler.transform(X_train)).float()
X_test_tensor = torch.from_numpy(std_scaler.transform(X_test)).float()
y_train_tensor = torch.from_numpy(y_train).long()
y_test_tensor = torch.from_numpy(y_test).long()
```
스탠다드 스케일러를 사용하는 이유?

# 텐서의 차원을 출력
```python
# 텐서의 차원을 출력합니다.
print(X_train_tensor.shape)
print(y_train_tensor.shape)
print(X_test_tensor.shape)
print(y_test_tensor.shape)
#출력
torch.Size([120, 4])
torch.Size([120])
torch.Size([30, 4])
torch.Size([30])
```

# 하이퍼 파라미터 설정
```python
# 하이퍼파라미터 설정
nb_epochs = 1000000  # 학습 에포크 수 (전체 트레이닝 데이터가 학습알고리즘을 한번 완전히 통과하는 과정)
minibatch_size = 100  # 미니배치 크기 (1000개의 미니배치가 생긴다)
```

# 신경망 모델 정의
```python
# 신경망 모델 정의
class Model(nn.Module):
    def __init__(self, input_dim, output_dim):
        super().__init__()
        self.linear_layers = nn.Sequential(
            nn.Linear(input_dim, 120),
            nn.LeakyReLU(0.1),
            nn.Linear(120, 110),
            nn.LeakyReLU(0.1),
            nn.Linear(110, 100),
            nn.LeakyReLU(0.1),
            nn.Linear(100, 90),
            nn.LeakyReLU(0.1),
            nn.Linear(90, 80),
            nn.LeakyReLU(0.1),
            nn.Linear(80, 70),
            nn.LeakyReLU(0.1),
            nn.Linear(70, 60),
            nn.LeakyReLU(0.1),
            nn.Linear(60, 50),
            nn.LeakyReLU(0.1),
            nn.Linear(50, 40),
            nn.LeakyReLU(0.1),
            nn.Linear(40, 30),
            nn.LeakyReLU(0.1),
            nn.Linear(30, 20),
            nn.LeakyReLU(0.1),
            nn.Linear(20, 10),
            nn.LeakyReLU(0.1),
            nn.Linear(10, 5),
            nn.LeakyReLU(0.1),
            nn.Linear(5, output_dim),
            nn.LogSoftmax(dim=1)
        )
    def forward(self, x):# 포워드 함수
        return self.linear_layers(x)
    def init_weights(self):# 가중치 초기화 함수
        for m in self.modules():
            if isinstance(m, nn.Linear):
                nn.init.kaiming_normal_(m.weight, nonlinearity='leaky_relu')
                nn.init.zeros_(m.bias)
```

# 모델 , 손실함수 , 최적화 알고리즘 초기화
```python
# 모델, 손실 함수, 최적화 알고리즘 초기화
input_dim = X_train_tensor.shape[1]  # 입력 차원
output_dim = 3  # 출력 차원 (클래스 수)
model = Model(input_dim, output_dim)
criterion = nn.NLLLoss()  # NLLLoss는 LogSoftmax의 결과를 입력으로 받는다.
optimizer = torch.optim.Adam(model.parameters())  # Adam 최적화 알고리즘
```

# GPU 사용설정
```python
# GPU 사용 설정
#CUDA를 사용못하면CPU를 사용하게된다
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = model.to(device)
X_train_tensor = X_train_tensor.to(device)
X_test_tensor = X_test_tensor.to(device)
y_train_tensor = y_train_tensor.to(device)
y_test_tensor = y_test_tensor.to(device)
```
데이터셋과 모델을 둘다 GPU에 올려야 쿠다 가속을 사용할수있다

# 모델 초기화
```python
# 모델 초기화
model.init_weights()
    def init_weights(self):
        for m in self.modules():
            if isinstance(m, nn.Linear):
                nn.init.kaiming_normal_(m.weight, nonlinearity='leaky_relu')
                nn.init.zeros_(m.bias)
```
이유는 모르겠지만 모델 초기화가 잘 이루어지지않는다 개선할 방법을 찾아야할듯하다

 # 학습시작
```python
# 학습 루프
for index in range(nb_epochs): # 에포크 횟수만큼 반복한다
    indices = torch.randperm(X_train_tensor.size(0), device=device)
    x_batch_list = X_train_tensor.index_select(0, indices).split(minibatch_size)
    y_batch_list = y_train_tensor.index_select(0, indices).split(minibatch_size)
    break_flag = False  # 플래그 초기화 손실함수에 따라 break문을 실행하기위한 플래그
    for x_minibatch, y_minibatch in zip(x_batch_list, y_batch_list):
        y_minibatch_pred = model(x_minibatch)
        loss = criterion(y_minibatch_pred, y_minibatch)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
        # 손실이 0.1보다 작으면 학습 중단
        if loss.item() < 0.05:
            print(f'Early stopping at epoch: {index} | Loss: {loss.item()}')
            break_flag = True  # 플래그 설정
            break
    if break_flag:  # 플래그가 설정되면 에포크 루프도 중단
        break
    if index % 100 == 0:
        print(f'Epoch: {index} | Loss: {loss.item()}')
```
 
 # 모델 평가
```python
 모델 평가
model.eval()
correct = 0
total = 0
with torch.no_grad():
    for x_test_batch, y_test_batch in zip(X_test_tensor.split(minibatch_size), y_test_tensor.split(minibatch_size)):
        y_test_pred = model(x_test_batch)
        _, predicted = torch.max(y_test_pred.data, 1)
        total += y_test_batch.size(0)
        correct += (predicted == y_test_batch).sum().item()
accuracy = 100 * correct / total
print(f'Accuracy of the model on the test set: {accuracy}%')
#출력
Epoch: 0 | Loss: 1.0497186183929443
Early stopping at epoch: 47 | Loss: 0.04750068113207817
Accuracy of the model on the test set: 90.0%
```

# 다음목표
>OPENCV라이브러리를 이용하여 붓꽃을 실제로 분류해보자
