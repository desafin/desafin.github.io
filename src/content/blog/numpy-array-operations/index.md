---
title: "np.array를 이용한 행렬의 연산"
description: "조건 필터링과 검색을 동시에 할수있다 다른 배열로 배열을 인덱싱 할수있는 기능 이를 통해 복잡한 배열값의 하위집합을 빠르게 접근가능 np.where 조건이 참일때의 배열 거짓일때의 배열"
pubDate: 2024-04-15T03:04:07.718Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "np.array를-이용한-행렬의-연산"
---

# 사칙연산
```python
import numpy as np
#np.array를 이요한 행렬의 연산 예제
data1= np.array([[1,2,3],[4,5,6]])
data2= np.array([[1,2,3],[4,5,6]])
#행렬의 덧셈
print(data1+data2)
#행렬의 뺄셈
print(data1-data2)
#행렬의 곱셈
print(data1*data2)
#행렬의 나눗셈
print(data1/data2)
#행렬의 나머지
print(data1%data2)
#행렬의 몫
print(data1//data2)
```
## 출력
```python
[[ 2  4  6]
 [ 8 10 12]]
[[0 0 0]
 [0 0 0]]
[[ 1  4  9]
 [16 25 36]]
[[1. 1. 1.]
 [1. 1. 1.]]
[[0 0 0]
 [0 0 0]]
[[1 1 1]
 [1 1 1]]
```
# np.array 의 인덱싱
> ## 코드
```python
import numpy as np
#np.array를 이dyd한 행렬의 연산 예제
data1= np.array([[1,2,3],[4,5,6]])
print(data1)
##행렬을 2행 2열 원소를  출력
print(data1[1,1])
#전체 행 1열의 원소를 출력
print(data1[:,1])
#전체행 전체열 출력
print(data1[:,:])
#행은 2열까지 열은 3열까지 출력
print(data1[:2,:3])
```
## 출력
```python
[[1 2 3]
 [4 5 6]]
5
[2 5]
[[1 2 3]
 [4 5 6]]
[[1 2 3]
 [4 5 6]]
```

# 불린 인덱싱
>- 조건 필터링과 검색을 동시에 할수있다
## 코드
```python
import numpy as np
#np.array를 이요한 행렬의 연산 예제
data1= np.array([[1,2,3],[4,5,6]])
#data1의 3보다 큰 원소에 true 반환
data2= data1 > 3
print(data2)
#true값만 추출하기
data3= data1[data2]
print(data3)
#data1의 원소 중 1보다 크고 3보다 작은 원소만 추출
data4= data1[(data1>1)&(data1<3)]
print(data4)
```
## 출력
```python
[[False False False]
 [ True  True  True]]
[4 5 6]
[2]
```

# fancy 인덱싱
> - 다른 배열로 배열을 인덱싱 할수있는 기능
> - 이를 통해 복잡한 배열값의 하위집합을 빠르게 접근가능
## 코드
```python
import numpy as np
#fancy 인덱싱
data1=np.random.randn(4,3)
print(data1)
#fanty 인덱싱을 사용하여 1,2행을 추출
print(data1[[1,2]])
#fanty 인덱싱을 사용하여 1과 -1행을 추출
print(data1[[1,-1]])
```
## 출력
```
[[ 0.35694927  0.49794256  1.32337858]
 [-2.04797697  0.73422976 -0.46039076]
 [ 1.78728978 -1.04393079  0.79786234]
 [-1.20708197  1.70198233 -0.42404993]]
[[-2.04797697  0.73422976 -0.46039076]
 [ 1.78728978 -1.04393079  0.79786234]]
[[-2.04797697  0.73422976 -0.46039076]
 [-1.20708197  1.70198233 -0.42404993]]
```

# 배열 복사 (얕은복사 깊은복사)
>## 얕은복사
### 코드
```python
import numpy as np
data1=np.array([[1,2,3],[4,5,6]])
print(data1)
#배열의 얕은복사
data2=data1[:2,:2]
print(data2)
#배열의 2행 2열을 4로 변경
data2[1,1]=4
print(data2)
print(data1)
```
### 출력
```python
[[1 2 3]
 [4 5 6]]
[[1 2]
 [4 5]]
[[1 2]
 [4 4]]
[[1 2 3]
 [4 4 6]]
```

## 깊은복사
>### 코드
``` python
import numpy as np
data1=np.array([[1,2,3],[4,5,6]])
print(data1)
#배열의 2행 2열까지 깊은복사
data2=np.copy(data1[:2,:2])
print(data2)
#data2의 2행 2열의 값을 1로변경
data2[1,1]=1
print(data2)
print(data1)
```
### 출력
```python
[[1 2 3]
 [4 5 6]]
[[1 2]
 [4 5]]
[[1 2]
 [4 1]]
[[1 2 3]
 [4 5 6]]
```

# 배열 조건 연산
> - np.where 조건이 참일때의 배열 거짓일때의 배열
## 코드
```python
import numpy as np
data1=np.array([7,5,5,4,1])
#행렬중에 3보다 작은 원소 번호 리턴
index=np.where(data1<3)
print(index)
print(data1[index])
#조건에 맞으면 -1로 틀리면 1로 바꾸기
data1=np.where(data1<3,-1,1)
print(data1)
```
## 출력
```python
(array([4], dtype=int64),)
[1]
[ 1  1  1  1 -1]
```

# 배열 데이터 분석

## 코드
```python
import numpy as np
data1=np.array([[1,2,3],[4,5,6]])
#배열의 최솟값
print(np.min(data1))
#배열의 최댓값
print(np.max(data1))
#배열의 합
print(np.sum(data1))
#배열의 합계값
print(np.sum(data1))
#배열의 평균값
print(np.mean(data1))
#배열의 분산값
print(np.var(data1))
#배열의 표준편차값
print(np.std(data1))
#배열의 최솟값의 인덱스번호
print(np.argmin(data1))
#배열의 최댓값의 인덱스번호
print(np.argmax(data1))
```
## 출력
```python
1
6
21
21
3.5
2.9166666666666665
1.707825127659933
0
5
```

# 배열데이터를 저장과 로드
> ## 코드
```python
import numpy as np
data1=np.array([[1,2,3],[4,5,6]])
#배열을 파일로 저장하기
np.save('data1.npy',data1)
#배열을 파일로블러오기
data2=np.load('data1.npy')
print(data1)
print(data2)
#한개이상의 배열 저장
data3=np.array([[1,2,3],[4,5,6]])
data4=np.array([[7,8,9],[10,11,12]])
#배열을 출력
print(data3)
print(data4)
#배열을 파일로 저장하기 savez
np.savez('data.npz',data3=data3,data4=data4)
#배열을 파일로 불러오기 load
data5=np.load('data.npz')
print(data5.files)
print(data5['data3'])
print(data5['data4'])
```
## 출력
```python
[[1 2 3]
 [4 5 6]]
[[1 2 3]
 [4 5 6]]
[[1 2 3]
 [4 5 6]]
[[ 7  8  9]
 [10 11 12]]
['data3', 'data4']
[[1 2 3]
 [4 5 6]]
[[ 7  8  9]
 [10 11 12]]

```
