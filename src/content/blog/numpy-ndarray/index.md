---
title: "Numpy"
description: "numpy의 핵심은 ndarry리스트 ndarray 는 다차원 행렬 구조 지원 ndarry와 파이썬 리스트의 차이점 파이썬 리스트 리스트 내의 각 원소타입이 다를수있다 내부 연결 리스트로 구현되어, 각 원소의 저장위치가 다를수있다 numpy ndar…"
pubDate: 2024-04-13T08:24:58.814Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "Numpy"
---

# Numpy의 ndarry
- numpy의 핵심은 ndarry리스트
- ndarray 는 다차원 행렬 구조 지원
- ndarry와 파이썬 리스트의 차이점
	
    - 파이썬 리스트
    	- 리스트 내의 각 원소타입이 다를수있다
        - 내부 연결 리스트로 구현되어, 각 원소의 저장위치가 다를수있다
    - numpy ndarray
    	- 각 원소의 타입이 동일함
        - 각 원소가 이어진 메모리에 배치됨
        - 메모리 및 계산속도 최적화
        
# ndarray 생성
> ## 코드
```python
import numpy as np
#nd array를 생성
a = np.array([1,2,3])
print(a)
#shape로 차원을 확인
print(a.shape)
#ndim으로 차원을 확인
print(a.ndim)
```
## 결과
```python
[1 2 3]
(3,)
1
```

# reshape로 배열구조 변경
> ## 코드
```python
import numpy as np
#nd array를 생성
data1 = np.array([1,2,3,4,5,6])
#reshape 함수를 이용하여 배열구조 변환
data2 = data1.reshape(3,2)
print(data2)
#-1을 사용하여 자동으로 계산
data3 = data1.reshape(3,-1)
print(data3)
```
## 출력
```python
[[1 2]
 [3 4]
 [5 6]]
[[1 2]
 [3 4]
 [5 6]]
```

# 데이터 지정방법
>## 코드
```python
import numpy as np
#nd array를 생성 dtype로 float64를 지정
data1 = np.array([[1,2,3],[4,5,6]], dtype=np.float64)
#데이터와 데이터 타입을 출력
print(data1)
print(data1.dtype)
#np.Type을 이용하여 데이터 타입을 변경
data2 = np.float64([[1,2,3],[4,5,6]])
print(data2)
print(data2.dtype)
```
## 출력
```python
[[1. 2. 3.]
 [4. 5. 6.]]
float64
[[1. 2. 3.]
 [4. 5. 6.]]
float64
```

# 데이터 타입변환
>## 코드
```python
import numpy as np
#nd array를 생성 dtype로 float64를 지정
data1 = np.array([[1,2,3],[4,5,6]], dtype=np.float64)
#as type을 이용하여 data1을 float32로 변환
data2 = data1.astype(np.float32)
print(data1)
print(data2)
print(data1.dtype)
print(data2.dtype)
```
## 출력
```python
[[1. 2. 3.]
 [4. 5. 6.]]
[[1. 2. 3.]
 [4. 5. 6.]]
float64
float32
```

# 행렬의 축을 변경
 ## 코드
```python
import numpy as np
#np array를 range 로 생성
data1 = np.arange(10).reshape(1,2,5)
print(data1)
print(data1.data.shape)
#np transpose로 축을 변경
data2 = np.transpose(data1)
print(data2)
print(data2.data.shape)
```

## 출력
```python
[[[0 1 2 3 4]
  [5 6 7 8 9]]]
(1, 2, 5)
[[[0]
  [5]]

 [[1]
  [6]]

 [[2]
  [7]]

 [[3]
  [8]]

 [[4]
  [9]]]
(5, 2, 1)
```
