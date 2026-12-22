---
title: "파이토치의 오차역전파법"
description: "torch.autograd 동작방법 텐서에.requires grad을 True로 설정하면 그 이후의 모든 텐서값을 추적한다 텐서 backward()를 호출하면 연산에 연겨뢴 각 텐서들의 미분값을 계산하여, 각텐서 객체 grad에 저장 require.…"
pubDate: 2024-04-25T05:58:32.245Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "파이토치의-오차역전파법"
---

# 자동미분 (torch.autograd)
>- torch.autograd 동작방법
>   - 텐서에.requires grad을 True로 설정하면 그 이후의 모든 텐서값을 추적한다
>   - 텐서 backward()를 호출하면 연산에 연겨뢴 각 텐서들의 미분값을 계산하여, 각텐서 객체 grad에 저장
>   - require.grad_()는 연결된 텐서로 부터의 계산된 자동미분값을 ,다시 현 텐서부터 시작하도록 만든다
  
 # 신경망 동작 이해
 > - 모델 및 데이터 생성
>  - forward pass로 입력데이터를 모델에 넣어서 예측값 계산
>  - 예측값과 실제값의 차이를 loss function으로 계산
>  - backward pass 로 각 모델미터를 loss값 기반으로 미분하여 저장
>  - optimizer로 모델 파라미터의 최적값을 찾기위해 파라미터 값 업데이트
 
 # 코드로 이해하는 autograd
 > - 텐서에 .require_grad 속성을 True 로 설정
>  - .requires_grad 속성이 True로 설정되면 텐서의 모든 연산추적을 위해 내부적으로 방향성 비순환 그래프(DAG)를 동적구성
> - 방향성 비순환 그래프 (DAG)의 leave 노드는 입력텐서이고, root노드는 결과텐서가 된다
> - 텐서 .backward()를 호출하면 연산에 연결된 각 텐서들의 미분값을 계산하여 각 텐세객체.grad에 저장
## 코드
```python
import torch
#사이즈 1 랜덤값을 생성 requites_grad=True
x = torch.rand(1, requires_grad=True)
#랜덤값을 생성
y=torch.rand(1)
#requires_grad=True
y.requires_grad=True
loss=y-x
print(loss)
loss.backward()
print(x.grad, y.grad)
```
##  출력
```python
tensor([0.2722], grad_fn=<SubBackward0>)
tensor([-1.]) tensor([1.])
```
- 입력차원이 4, 출력차원이 3이고 ,Linear Layer함수를 y=(x*W)+b로 정의
- require_grad=True 인 텐서와 연결되어 계산되는 텐서는 grad_fn속성을 가지며, 관련정보는 backward()시 사용된다
## 코드
```python
import torch
#입력차원이 4인 텐서 생성
x=torch.ones(4)
print(x)
#출력차원이 3인 텐서 생성
y=torch.zeros(3)
print(y)
W=torch.randn(4,3,requires_grad=True)
b=torch.randn(3,requires_grad=True)
z=torch.matmul(x,W)+b
print(W,b,z)
```
## 출력
```python
tensor([1., 1., 1., 1.])
tensor([0., 0., 0.])
tensor([[-1.5284, -0.2996,  2.7793],
        [ 1.9353, -0.0608, -1.5925],
        [ 0.4221, -0.6478,  0.7389],
        [ 0.8819, -0.4930,  0.3017]], requires_grad=True) tensor([1.4820, 0.3541, 0.7088], requires_grad=True) tensor([ 3.1928, -1.1470,  2.9362], grad_fn=<AddBackward0>)
```

# Loss함수와 MSE
>- MSE(Mean Square Error): 평균제곱근 오차
> - 실제값과 예측값의 차이르르 제곱한값의 평균
## 코드
```python
import torch
import torch.nn.functional as F
#입력차원이 4인 텐서 생성
x=torch.ones(4)
#출력차원이 3인 텐서 생성
y=torch.zeros(3)
W=torch.randn(4,3,requires_grad=True)
b=torch.randn(3,requires_grad=True)
z=torch.matmul(x,W)+b
loss=F.mse_loss(z,y)
loss.backward()
#미분값을 출력
print(loss,W.grad,b.grad)
```
## 출력
```python
tensor(14.0180, grad_fn=<MseLossBackward0>) tensor([[4.2261, 0.1255, 0.9026],
        [4.2261, 0.1255, 0.9026],
        [4.2261, 0.1255, 0.9026],
        [4.2261, 0.1255, 0.9026]]) tensor([4.2261, 0.1255, 0.9026])
```

# 파라미터 업데이트
> ## 코드
```python
import torch
import torch.nn.functional as F
#입력차원이 4인 텐서 생성
x=torch.ones(4)
#출력차원이 3인 텐서 생성
y=torch.zeros(3)
W=torch.randn(4,3,requires_grad=True)
b=torch.randn(3,requires_grad=True)
z=torch.matmul(x,W)+b
loss=F.mse_loss(z,y)
loss.backward()
#미분값을 출력
print(loss,W.grad,b.grad)
#쓰레숄드를 0.1로 설정
threshold = 0.1
#러닝 레이트 0.1로 설정
learning_rate = 0.1
#이터레이션 0으로 설정
iteration_num = 0
#손실이 쓰레숄드보다 큰 동안 업데이트
while loss > threshold:
    iteration_num += 1
    W=W-learning_rate*W.grad
    b=b-learning_rate*b.grad
    print(iteration_num,loss,z,y)
    #detach(): 텐서를 기존 방향성 비순환 그래프(DAG)에서 제거
    #requires_grad_(True): 연결된 텐서로부터의 계산된 자동미분값을 ,다시 현 텐서로 부터시작하도로 만든다
    W.detach_().requires_grad_(True)#기존 연산을 끊고 새로 연산한다
    b.detach_().requires_grad_(True)
    z=torch.matmul(x,W)+b
    loss=F.mse_loss(z,y)
    loss.backward()
print(iteration_num,loss,z,y)
```
## 출력
```python
tensor(2.2005, grad_fn=<MseLossBackward0>) tensor([[ 1.5859,  0.4631, -0.4522],
        [ 1.5859,  0.4631, -0.4522],
        [ 1.5859,  0.4631, -0.4522],
        [ 1.5859,  0.4631, -0.4522]]) tensor([ 1.5859,  0.4631, -0.4522])
1 tensor(2.2005, grad_fn=<MseLossBackward0>) tensor([ 2.3788,  0.6946, -0.6784], grad_fn=<AddBackward0>) tensor([0., 0., 0.])
2 tensor(0.9780, grad_fn=<MseLossBackward0>) tensor([ 1.5859,  0.4631, -0.4522], grad_fn=<AddBackward0>) tensor([0., 0., 0.])
3 tensor(0.4347, grad_fn=<MseLossBackward0>) tensor([ 1.0573,  0.3087, -0.3015], grad_fn=<AddBackward0>) tensor([0., 0., 0.])
4 tensor(0.1932, grad_fn=<MseLossBackward0>) tensor([ 0.7048,  0.2058, -0.2010], grad_fn=<AddBackward0>) tensor([0., 0., 0.])
4 tensor(0.0859, grad_fn=<MseLossBackward0>) tensor([ 0.4699,  0.1372, -0.1340], grad_fn=<AddBackward0>) tensor([0., 0., 0.])
```

# 옵티마이저(Optimizer)와 경사하강법
>- 최적화는 각 학습단계에서 모델의 오류를 줄이기 위해 모델 매개변수를 조정하는 과정으로 옵티마이저는 최적화 알고리즘을 의미함
> - 대표적인 최적화 알고리즘이 확률적 경사하강법
> - 파이토치에서는 모델과 데이터 타입에 따라 보다 좋은 성능을 제공하는 ADAM이나 RMSprop과 같은 다양한 옵티마이저가 존재한다
