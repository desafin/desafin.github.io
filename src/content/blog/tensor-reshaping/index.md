---
title: "파이토치 기본 문법 이해: 텐서변환"
description: "3차원 데이터 텐서는 높이 너비 깊이 순으로 정의된다 view메서드는 reshape 메서드와 사용법이 동일하다 (원소수를 유지하면서 텐서의 크기변경을 할때 많이쓴다)"
pubDate: 2024-04-12T03:48:39.896Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "파이토치-기본-문법-이해-텐서변환"
---

# 텐서
>3차원 데이터 텐서는 높이 너비 깊이 순으로 정의된다
## 코드
```python
import torch
#텐서의 높이 너비 깊이를 출력해보자
data1=torch.DoubleTensor([
    [[1,2,3],
    [4,5,6]],
    [[7,8,9],
    [10,11,12]]
])
print(data1.shape,"높이 (k)",data1.size(0),"너비 (n)",data1.size(1),"깊이 (m)",data1.size(2))
```
## 출력
```python
torch.Size([2, 2, 3]) 높이 (k) 2 너비 (n) 2 깊이 (m) 3
```




# reshape(): 배열구조 변경
> ## 코드
```python
import torch
data1=torch.DoubleTensor([[1,2,3],[4,5,6]])
print(data1,data1.shape)
data1=data1.reshape(3,2)
print(data1)
data1=data1.reshape(2,-1)# -1은 열을 행의 갯수에 맞춰 자동계산
print(data1)
```
## 출력
```
tensor([[1., 2., 3.],
        [4., 5., 6.]], dtype=torch.float64) torch.Size([2, 3])
tensor([[1., 2.],
        [3., 4.],
        [5., 6.]], dtype=torch.float64)
tensor([[1., 2., 3.],
        [4., 5., 6.]], dtype=torch.float64)
```

# view(): 텐서 구조 변경
> view메서드는 reshape 메서드와 사용법이 동일하다
(원소수를 유지하면서 텐서의 크기변경을 할때 많이쓴다)

# squeeze(): 텐서 차원 압축
> ## 차원이 1인 경우 해당 차원을 제거
### 코드
```python
import torch
#실수 텐서 생성
data1 = torch.FloatTensor([[1], [2], [3]])
#텐서 차원을 압축
data2=data1.squeeze()
#data 1 출력
print(data1,data1.dim(),str(data1.size())+"\n")
#data 2 출력
print(data2,data2.dim(),data2.size())
```
### 출력
```python
tensor([[1.],
        [2.],
        [3.]]) 2 torch.Size([3, 1])
tensor([1., 2., 3.]) 1 torch.Size([3])
```

# unsqueeze :특정위치에 1인 차원 증가
>## 코드
```python
import torch
#실수 텐서 생성
data1 = torch.FloatTensor([[1], [2], [3]])
#텐서 차원을 1차원 증가
data2=data1.unsqueeze(1)
#data 1 출력
print(data1,data1.dim(),str(data1.size())+"\n")
#data 2 출력
print(data2,data2.dim(),data2.size())
```
## 출력
```python
tensor([[1.],
        [2.],
        [3.]]) 2 torch.Size([3, 1])
tensor([[[1.]],
        [[2.]],
        [[3.]]]) 3 torch.Size([3, 1, 1])
```
