---
title: "인공 신경망의 종류"
description: "오직 입력층에서 출력층 방향으로 연산이 전개되는 다층 퍼셉트론 피드포워드 신경망과 달리, 입력층 또는 은닉층의 연산이 출력층으로만 전개되지않고 , 또다른 입력층등의 입력으로도 사용되는 다층 퍼셉트론 구조 모든 노드가 연결되어있는 레이어를 Full c…"
pubDate: 2024-04-21T03:16:03.887Z
series: "처음시작하는 딥러닝과 파이토치 정리"
cover: "./images/01.png"
velogSlug: "인공-신경망의-종류"
---

# 인공신경망 Artificial Neural Network

## 피드 포워드 신경망 (Feed Forward Neural Network ,FFNN)
- 오직 입력층에서 출력층 방향으로 연산이 전개되는 다층 퍼셉트론

![](./images/01.png)
- https://ko.wikipedia.org/wiki/%EC%88%9C%EB%B0%A9%ED%96%A5_%EC%8B%A0%EA%B2%BD%EB%A7%9D
## 순환 신경망 (Recurrent Neural Network, RNN)
- 피드포워드 신경망과 달리, 입력층 또는 은닉층의 연산이 출력층으로만 전개되지않고 , 또다른 입력층등의 입력으로도 사용되는 다층 퍼셉트론 구조
![](./images/02.png)
- https://ko.wikipedia.org/wiki/%EC%88%9C%ED%99%98_%EC%8B%A0%EA%B2%BD%EB%A7%9D

## 선형계층 (Linear Layer)
>- 모든 노드가 연결되어있는 레이어를 Full connected Layer라고 한다
> - 전결합층 (Full Connected Layer FC layer 또는 Dense Layer 라고도 한다
> - 모든 입력 노드가 ,출력 노드에 연결되어 있는 형태로 DNN의 가장 기본이 되는 구성요소
> - y=x*W+b 를 기반으로 선형관계를 근사함
> - 입력차원을 특정 차원으로 변형하는 역할을 함
> - 선형계층 (Linear Layer) 은 딥러닝에서 행렬로 연산된다
