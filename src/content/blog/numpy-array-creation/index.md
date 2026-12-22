---
title: "numpy 배열생성"
description: "0~1사이의 균일한 확률 분포로 실수 난수로 shape 모양의 배열을 생성 기댓값이 0이고 표준편차가 1일 가우시안 표준 정규분포를 따르는 실수난수로 shape 모양 배열을 생성"
pubDate: 2024-04-15T01:00:37.422Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "numpy-특정값으로-배열생성"
---

># 정해진 값으로 배열을 생성
## 코드
```python
import numpy as np
#np.zeros를 이용해 0으로 채워진 배열을 생성
data1= np.zeros(shape=(2,3))
print(data1)
#np.ones를 이용해 1로 채워진 배열을 생성
data2= np.ones(shape=(2,3))
print(data2)
#np.full을 이용해 특정 값으로 채워진 배열을 생성
data3= np.full(shape=(2,3), fill_value=7)
print(data3)
```
## 출력
```python
[[0. 0. 0.]
 [0. 0. 0.]]
[[1. 1. 1.]
 [1. 1. 1.]]
[[7 7 7]
 [7 7 7]]
```

># 랜덤값으로 배열을 생성
## np.random.rand
- 0~1사이의 균일한 확률 분포로 실수 난수로 shape 모양의 배열을 생성
### 코드
```python
import numpy as np
#random.rand를 이용하여 0~1사이의 랜덤한 값으로 3x3 행렬을 생성
data1= np.random.rand(3,3)
print(data1)
```
### 출력
```python
[[0.17730553 0.63503422 0.95194582]
 [0.2827878  0.67643263 0.91456102]
 [0.63463239 0.81966566 0.55427469]]
```
## np.random.randn()
- 기댓값이 0이고 표준편차가 1일 가우시안 표준 정규분포를 따르는 실수난수로 shape 모양 배열을 생성
### 코드
```python
import numpy as np
#random.randn을 이용하여 3x3 행렬을 생성
data1= np.random.randn(3,3)
print(data1)
```
### 출력
```
[[-0.41855082  1.07528749 -0.48520443]
 [ 0.73484446  0.56754086 -1.42893595]
 [-1.74804371  0.17500569  0.89183646]]

```
