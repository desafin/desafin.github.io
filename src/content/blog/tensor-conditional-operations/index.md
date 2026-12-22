---
title: "텐서 조건 연산"
pubDate: 2024-04-13T07:34:54.830Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "텐서-조건-연산"
---

# where()
> - 조건에 맞는 인덱스 출력
## 코드
```python
import torch
#랜덤값의 토치 텐서 생성 값을범위를 1~10의 정수로
data1 = torch.randint(1, 10, (3, 3))
#데이터를 출력
print(data1)
# 3보다 작은 인덱스 번호 리턴
index = torch.where(data1 < 3)
#인덱스 번호 출력
print(index)
```
## 출력
```python
tensor([[3, 8, 6],
        [8, 9, 2],
        [3, 9, 9]])
(tensor([1]), tensor([2]))
```

## 조건에 맞는 값 특정 다른 값으로 변환
> ## 코드
```python
import torch
#랜덤값의 토치 텐서 생성 값을범위를 1~10의 정수로
data1 = torch.randint(1, 10, (3, 3))
#데이터를 출력
print(data1)
#3보다 큰값인 원소일경우 -1로 아니면 1로 수정
data2 = torch.where(data1 > 5, -1,1)
#데이터를 출력
print(data2)
```
## 출력
```python
tensor([[6, 4, 9],
        [9, 3, 6],
        [9, 2, 2]])
tensor([[-1,  1, -1],
        [-1,  1, -1],
        [-1,  1,  1]])
```

# 텐서 데이터 분석
> ## 코드
```python
import torch
#파이토치 float텐서 생성
data1 = torch.FloatTensor([[1.0, 2.0, 3.0],[4.0, 5.0, 6.0]])
#텐서의 최소값 출력
print(data1.min())
#텐서의 최대값 출력
print(data1.max())
#텐서의 합 출력
print(data1.sum())
#텐서의 평균값 출력
print(data1.mean())
#텐서의 분산값출력
print(data1.var())
#텐서의 표준편차 출력
print(data1.std())
#텐서의 최소값의 인덱스 번호
print(data1.argmin())
#텐서의 최대값의 인덱스 번호
print(data1.argmax())
```
## 출력
```python
tensor(1.)
tensor(6.)
tensor(21.)
tensor(3.5000)
tensor(3.5000)
tensor(1.8708)
tensor(0)
tensor(5)
```

# 텐서의 저장과 불러오기
> ## 코드
```python
import torch
#파이토치 float텐서 생성
data1 = torch.FloatTensor([[1.0, 2.0, 3.0],[4.0, 5.0, 6.0]])
#텐서의 출력
print(data1)
#텐서의 저장
torch.save(data1, 'tensor.pt')
#텐서 불러오기
data2 = torch.load('tensor.pt')
#불러온 텐서 출력
print(data2)
```
## 출력
```python
tensor([[1., 2., 3.],
        [4., 5., 6.]])
tensor([[1., 2., 3.],
        [4., 5., 6.]])
```

# 한개 이상의 텐서 저장과 출력
> ## 코드
```python
import torch
#파이토치 float텐서 생성
data1 = torch.FloatTensor([[1.0, 2.0, 3.0],[4.0, 5.0, 6.0]])
data2 = torch.FloatTensor([[1.0, 2.0, 3.0],[4.0, 5.0, 6.0]])
data3 = torch.FloatTensor([[1.0, 2.0, 3.0],[4.0, 5.0, 6.0]])
#텐서를 출력
print(data1)
print(data2)
print(data3)
#여러개의 텐서를 저장
datas= {'data1':data1, 'data2':data2, 'data3':data3}
#텐서를 저장
torch.save(datas, 'datas.pt')
#텐서를 불러오기
datas = torch.load('datas.pt')
#텐서를 출력
print(datas['data1'])
print(datas['data2'])
print(datas['data3'])
```
## 출력
```python
tensor([[1., 2., 3.],
        [4., 5., 6.]])
tensor([[1., 2., 3.],
        [4., 5., 6.]])
tensor([[1., 2., 3.],
        [4., 5., 6.]])
tensor([[1., 2., 3.],
        [4., 5., 6.]])
tensor([[1., 2., 3.],
        [4., 5., 6.]])
tensor([[1., 2., 3.],
        [4., 5., 6.]])
```
