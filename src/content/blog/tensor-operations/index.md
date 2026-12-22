---
title: "파이토치 기본문법 이해:텐서연산"
description: "행과 열을 교환하여 얻는 행렬 pytorch 는 numpy의 ndarray 를 GPU에서 실행시킬수있도록 하기위해 개발되었음으로 pytorch의 텐서와 numpy의 ndarry는 서로 변환가능하다 tensor객체.numpy(): tensor객체를 n…"
pubDate: 2024-04-12T04:45:16.397Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "파이토치-기본문법-이해텐서연산"
---

# 데이터 타입변환
> ## 코드
```python
import torch
#플로트 타입의 0으로 초기화된 텐서 생성
data1= torch.zeros(2, dtype=torch.float)
#더블 타입의 0으로 초기화된 텐서 생성
data2= torch.zeros(2,4, dtype=torch.double)
#하프 타입의 0으로 초기화된 텐서 생성
data3= torch.zeros(2,2,3, dtype=torch.half)
print(data1.dtype,data2.dtype,data3.dtype)
#data1 토치 플로트 32비트로 변환
data1= data1.type(torch.float32)
#data2 토치 인트로 변환
data2= data2.type(torch.int)
#data3 토치 더블로 변환
data3= data3.type(torch.double)
print(data1.dtype,data2.dtype,data3.dtype)
```
## 결과
```python
torch.float32 torch.float64 torch.float16
torch.float32 torch.int32 torch.float64
```

# 전치 행렬
> 행과 열을 교환하여 얻는 행렬 
## 코드
```python
#전치행렬의 예제
data1= torch.tensor([[1,2],[3,4]])
#텐서의 전치행렬을 구함
data2= data1.T
print(data1)
print(data2)
```
## 결과
```python
tensor([[1, 2],
        [3, 4]])
tensor([[1, 3],
        [2, 4]])
```

# numpy와 pytorch
> pytorch 는 numpy의 ndarray 를 GPU에서 실행시킬수있도록 하기위해 개발되었음으로 pytorch의 텐서와 numpy의 ndarry는 서로 변환가능하다
- tensor객체.numpy(): tensor객체를 numpy의 ndarry객체로 전환
- torch.from_numpy(ndarry):numpy의 ndarry를 텐서 객체로 변환
## 코드
```python
import torch
import numpy as np
data1 = np.array([[1, 2], [3, 4]])
#데이터 1의 타입을 출력
print(data1,type(data1))
#numpy의 ndarry를 텐서객체로 변환
data2=torch.from_numpy(data1)
#데이터 2의 타입을 출력
print(data2,type(data2))
#텐서를 numpy의 ndarray로 변환
data3=data2.numpy()
#데이터 3의 타입을 출력
print(data3,type(data3))
```
## 출력
```python
[[1 2]
 [3 4]] <class 'numpy.ndarray'>
tensor([[1, 2],
        [3, 4]], dtype=torch.int32) <class 'torch.Tensor'>
[[1 2]
 [3 4]] <class 'numpy.ndarray'>
```

# arange() : 1차원 텐서 생성
>## 코드
```python
import torch
#torch의 arange 함수를 사용하여 0부터 4까지 1씩 증가하는 텐서를 생성
data1 = torch.arange(1,5)
print(data1)
#torch의 arange 함수를 사용하여 0부터 4까지 2씩 증가하는 텐서를 생성
data2 = torch.arange(1,5,2)
print(data2)
```
## 출력
```python
tensor([1, 2, 3, 4])
tensor([1, 3])
```

# linspace():범위 내 1차원 텐서 균등생성
>## 코드
```python
import torch
#torch의 linspace 함수를 이용하여 1에서 5범위의 4개 값을 생성
data1 = torch.linspace(1, 5, 4)
print(data1)
```
## 결과
```python
tensor([1.0000, 2.3333, 3.6667, 5.0000])
```

# 텐서 곱셈
>- 본래 행결곱셈은 앞 행렬과 뒷행렬의 열의 갯수가 같아야 가능하지만
> - tensor 연산은 shape가 동일해야하고 행과 열이 같은값끼리 연산이 가능하다
## 코드
```python
import torch
data1=torch.full((3,2),2)
data2=torch.full((2,3),1)
#텐서의 곱셈
print(torch.matmul(data1,data2))
```
## 출력
```python
tensor([[4, 4, 4],
        [4, 4, 4],
        [4, 4, 4]])
```
