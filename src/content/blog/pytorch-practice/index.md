---
title: "파이토치 실습"
description: "계층(Layer):모듈 을 구성하는 한개의 계층을 의미한다 모듈(module):한개 이상의 계층이 모여 구성된것, 모듈이 모여서 새로운 모듈 구성가능 모델 (model):최종적인 네트워크 한개의 모듈이 될수도있고 여러개의 모듈이 하나의 모델이 될수수…"
pubDate: 2024-04-21T05:17:36.394Z
series: "처음시작하는 딥러닝과 파이토치 정리"
velogSlug: "파이토치-실습"
---

# 파이토치 모델 용어 정리
> - 계층(Layer):모듈 을 구성하는 한개의 계층을 의미한다
> - 모듈(module):한개 이상의 계층이 모여 구성된것, 모듈이 모여서 새로운 모듈 구성가능
> - 모델 (model):최종적인 네트워크 한개의 모듈이 될수도있고 여러개의 모듈이 하나의 모델이 될수수도 있다.

# torch.nn 과 nn.Module
>- torch.nn 네임 스페이스는 신경망을 구성하는데 필요한 모든 구성요소를 제공한다
> - 모든 파이토치 모듈은 nn.Module 의 하위 클래스이다.
> - 모든 파이토치 신경망 모델은 nn.Module을 상속받은 하위 클래스로 정의한다
> - init 에서 신경망 계층 초기화가 필요하다
> - forward()메서드에서 입력데이터에 대한 연산정의가 필요하다

# 로우레벨 선형 레이어 구현(Raw-Level Linrar Layer)
```python
import torch
#Linear 함수를 정의한다면
def LinearFuntion(x, w, b):
    y = torch.matmul(x, w) + b
    return y
#입력층
x = torch.FloatTensor(4)
#가중치 4*3의 행렬
w = torch.FloatTensor(4,3)
#편향(출력의 개수가 3개이므로)
b = torch.FloatTensor(3)
#w x b의 shape를 출력
#W torch.Size([4, 3]) b torch.Size([3]) X torch.Size([4])
print("W",w.shape,"b",b.shape,"X",x.shape)
#y = Wx+b의 결과를 출력
y= LinearFuntion(x, w, b)
#y torch.Size([3])
print("y",y.shape)
```

# nn.Module 기반, Linear Layer 구현
>- 신경망 모델 클래스를 만들고 nn.Module를 상속받음
> - init에서 신경망 계층 초기화 선언
> - forward() 메서드에서 입력데이터에 대한 연산을 정의
```python
#torch를 임포트
import torch
#torch.nn을 nn으로 임포트
import torch.nn as nn
#Neural Network 클래스를 선언
class NeuralNetwork(nn.Module):
    #생성자를 선언
    def __init__(self):
        #super()함수는 super (subclass이름 ,subclass객체)__init__()과 같이 써야하지만
        #하부 클래스 선언 내부에서 super를 사용할 때는 super().__init__()으로 사용하면 두인자가 넣어져서 호출된다
        super().__init__()
        #init 함수에서 신경망 계층 초기화
        self.w = torch.FloatTensor(4,3)
        self.b = torch.FloatTensor(3)
        #forward 함수를 선언
    def forward(self, x):
        #|x|=(input_dim)
        #|y|=input_dim * output_dim+output_dim=output_dim
        y = torch.matmul(x, self.w) + self.b
        return y
x=torch.FloatTensor(4)
mylinear = NeuralNetwork()
#forward에 넣을 인자값으로 호춢하면 내부적으로 forward함수가 자동으로 호출된다(정석적방법)
#내부 처리중 forward()전처리/후처리도 수행하므로 forward()함수를 직접 호출하면 전처리/후처리를 수행하지않게될수도있다
y=mylinear(x)
#tensor([5.2131e-26, 0.0000e+00, 0.0000e+00]) torch.Size([3])
print(y,y.shape)
```
## 좀더 개선
```python
#torch를 임포트
import torch
#torch.nn을 nn으로 임포트
import torch.nn as nn
#Neural Network 클래스를 선언
class NeuralNetwork(nn.Module):
    #생성자를 선언
    def __init__(self,input_dim, output_dim):
        #super()함수는 super (subclass이름 ,subclass객체)__init__()과 같이 써야하지만
        #하부 클래스 선언 내부에서 super를 사용할 때는 super().__init__()으로 사용하면 두인자가 넣어져서 호출된다
        super().__init__()
        #init 함수에서 신경망 계층 초기화
        self.w = torch.FloatTensor(input_dim, output_dim)
        self.b = torch.FloatTensor(output_dim)
        #forward 함수를 선언
    def forward(self, x):
        #|x|=(input_dim)
        #|y|=input_dim * output_dim+output_dim=output_dim
        y = torch.matmul(x, self.w) + self.b
        return y
x=torch.FloatTensor(4)
mylinear = NeuralNetwork(4,3)
#forward에 넣을 인자값으로 호춢하면 내부적으로 forward함수가 자동으로 호출된다(정석적방법)
#내부 처리중 forward()전처리/후처리도 수행하므로 forward()함수를 직접 호출하면 전처리/후처리를 수행하지않게될수도있다
y=mylinear(x)
#tensor([0., 0., 0.]) torch.Size([3])
print(y,y.shape)
#파라미터들을 출력하는 반복문 하지만 아무출력도 없을것이다
for param in mylinear.parameters():
    print(param)
```
## for param in mylinear.parameters():를 사용하기 위한 방법
>- nn.parameter()함수는 파라미터를 생성한다
```python
#torch를 임포트
import torch
#torch.nn을 nn으로 임포트
import torch.nn as nn
#Neural Network 클래스를 선언
class NeuralNetwork(nn.Module):
    #생성자를 선언
    def __init__(self,input_dim, output_dim):
        #super()함수는 super (subclass이름 ,subclass객체)__init__()과 같이 써야하지만
        #하부 클래스 선언 내부에서 super를 사용할 때는 super().__init__()으로 사용하면 두인자가 넣어져서 호출된다
        super().__init__()
        #init 함수에서 신경망 계층 초기화
        #nn.parameter()함수는 파라미터를 생성하고, 이를 텐서로 초기화한다
        self.w = nn.Parameter(torch.FloatTensor(input_dim, output_dim))
        self.b = nn.Parameter(torch.FloatTensor(output_dim))
        #forward 함수를 선언
    def forward(self, x):
        #|x|=(input_dim)
        #|y|=input_dim * output_dim+output_dim=output_dim
        y = torch.matmul(x, self.w) + self.b
        return y
x=torch.FloatTensor(4)
mylinear = NeuralNetwork(4,3)
#forward에 넣을 인자값으로 호춢하면 내부적으로 forward함수가 자동으로 호출된다(정석적방법)
#내부 처리중 forward()전처리/후처리도 수행하므로 forward()함수를 직접 호출하면 전처리/후처리를 수행하지않게될수도있다
y=mylinear(x)
#tensor([0., 0., 0.]) torch.Size([3])
print(y,y.shape)
#Parameter containing:
#tensor([[2.0157e+00, 1.9254e-42, 0.0000e+00],
#        [0.0000e+00, 0.0000e+00, 0.0000e+00],
#        [0.0000e+00, 0.0000e+00, 0.0000e+00],
#        [0.0000e+00, 0.0000e+00, 0.0000e+00]], requires_grad=True)
#Parameter containing:
#tensor([0., 0., 0.], requires_grad=True)
for param in mylinear.parameters():
    print(param)
```
## nn.Linear 
- 하나의 모듈은 내부에 여러모듈이 있을수있다.
- Linear 클래스를 이용해 좀더 간단하게 구현할수있다
```python
#torch를 임포트
import torch
#torch.nn을 nn으로 임포트
import torch.nn as nn
#Neural Network 클래스를 선언
class NeuralNetwork(nn.Module):
    #생성자를 선언
    def __init__(self,input_dim, output_dim):
        #super()함수는 super (subclass이름 ,subclass객체)__init__()과 같이 써야하지만
        #하부 클래스 선언 내부에서 super를 사용할 때는 super().__init__()으로 사용하면 두인자가 넣어져서 호출된다
        super().__init__()
        #linear를 사용
        self.linear = nn.Linear(input_dim, output_dim)
        #forward 함수를 선언
    def forward(self, x):
        #|x|=(input_dim)
        #|y|=input_dim * output_dim+output_dim=output_dim
        #linear를 사용
        y = self.linear(x)
        return y
x=torch.FloatTensor(4)
mylinear = NeuralNetwork(4,3)
#forward에 넣을 인자값으로 호춢하면 내부적으로 forward함수가 자동으로 호출된다(정석적방법)
#내부 처리중 forward()전처리/후처리도 수행하므로 forward()함수를 직접 호출하면 전처리/후처리를 수행하지않게될수도있다
y=mylinear(x)
#tensor([0., 0., 0.]) torch.Size([3])
print(y,y.shape)
for param in mylinear.parameters():
    print(param)
#tensor([-0.4869, -0.3811,  0.1814], grad_fn=<ViewBackward0>) torch.Size([3])
#Parameter containing:
#tensor([[-0.2298,  0.1230, -0.2149,  0.4240],
#        [ 0.0414, -0.0409,  0.2805, -0.0129],
#        [ 0.0044, -0.1151, -0.2295,  0.2061]], requires_grad=True)
#Parameter containing:
#tensor([-0.4869, -0.3811,  0.1814], requires_grad=True)
```
