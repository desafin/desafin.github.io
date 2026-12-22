---
title: "텐서 인덱싱"
description: "다른배열로 인덱싱 할수있는 기능 이를통해 복잡한 배열의 연속되지않는 일부분을 빠르게 접근가능 파이토치에서 텐서를 복사하는 다양한 방법이있지만 clone과 detach메서드를 사용하는것이 가장 깔끔한 방법이라고한다 clone:기존 텐서객체의 내용을 복…"
pubDate: 2024-04-13T07:10:18.360Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "텐서-인덱싱"
---

# 텐서에서 특정데이터를 가져오기
> ## 코드
```python
import torch
data1= torch.tensor([[1, 2, 3],[4, 5, 6]])
#data1 출력
print(data1)
#데이터의 1행 1열 출력
print(data1[0][0])
#전체행의 1열 출력
print(data1[:,1])
#전체열 전체행 출력
print(data1[:,:])
#첫번째 행 2열까지 출력
print(data1[:1,:2])
```
## 출력
```python
tensor([[1, 2, 3],
        [4, 5, 6]])
tensor(1)
tensor([2, 5])
tensor([[1, 2, 3],
        [4, 5, 6]])
tensor([[1, 2]])
```

# 불린 인덱싱
> ## 코드
```python
import torch
data1= torch.tensor([[1, 2, 3],[4, 5, 6]])
#불린 인덱싱
data2= data1>3
print(data2)
print(data1[(data1>3) & (data1<5)])
```
## 결과
```python
import torch
data1= torch.tensor([[1, 2, 3],[4, 5, 6]])
#불린 인덱싱
tensor([[False, False, False],
        [ True,  True,  True]])
tensor([4])
```

# 팬시 인덱싱
> - 다른배열로 인덱싱 할수있는 기능
> - 이를통해 복잡한 배열의 연속되지않는 일부분을 빠르게 접근가능
## 코드
```python
import torch
#랜덤값의 토치 텐서 생성
data1 = torch.randn(4, 3)
#data1 출력
print(data1)
#data1의 1행 2열 인덱스 출력
print(data1[1,2])
#data1의 1행 마지막열 출력
print(data1[1,-1])
```
## 결과
```python
tensor([[-0.6533,  0.0033,  1.3848],
        [ 0.5237, -0.8598, -0.6446],
        [ 0.9254, -0.4492, -1.2896],
        [ 0.9805,  0.3394,  0.2790]])
tensor(-0.6446)
tensor(-0.6446)
```

# 텐서 복사
> - 파이토치에서 텐서를 복사하는 다양한 방법이있지만
> - clone과 detach메서드를 사용하는것이 가장 깔끔한 방법이라고한다
> - clone:기존 텐서객체의 내용을 복사한 텐서 생성(얕은복사)
> - detach:기존텐서객체 그래프에서 분리된 텐서로 생성(깊은복사)
```python
import torch
#랜덤값의 토치 텐서 생성
data1 = torch.randn(4, 3)
#데이터를 출력
print(data1)
#clone detach로 복사
data2 = data1[:2,:2].clone().detach()
#데이터를 출력
print(data2)
```
## 출력
```python
tensor([[-0.4964,  1.2367, -0.2823],
        [ 0.1971,  2.6956, -1.8889],
        [-0.1698, -0.6257,  0.9411],
        [ 0.3676, -1.0943, -1.0013]])
tensor([[-0.4964,  1.2367],
        [ 0.1971,  2.6956]])
```
