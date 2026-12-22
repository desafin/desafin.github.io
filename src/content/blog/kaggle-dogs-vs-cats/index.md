---
title: "kaggle:Dogs vs. Cats Redux: Kernels Edition"
description: "pretrained 모델을 가지고 전이학습을 이용하여 dog와 cat을 분류해보자 test데이터셋에는 라벨이없다 각 이미지가 개일 확률을 submission.csv로 저장하여 제출하여 채점을 해보자"
pubDate: 2024-05-26T12:51:30.404Z
series: "처음시작하는 딥러닝과 파이토치 정리"
cover: "./images/01.png"
velogSlug: "kaggleDogs-vs.-Cats-Redux-Kernels-Edition"
---

# kaggle:Dogs vs. Cats Redux: Kernels Edition
>https://www.kaggle.com/competitions/dogs-vs-cats-redux-kernels-edition/submissions

# 목표
>pretrained 모델을 가지고 전이학습을 이용하여 dog와 cat을 분류해보자
test데이터셋에는 라벨이없다 각 이미지가 개일 확률을 
submission.csv로 저장하여 제출하여 채점을 해보자 
```
id,label
1,0.993
2,0.993
3,0.993
4,0.993
5,0.007
6,0.007
7,0.007
8,0.007
9,0.007
```


# 데이터셋
> ## 학습 데이터셋 ![](./images/01.png)
![](./images/02.png)
## 테스트 데이터셋
![](./images/03.png)


# 라이브러리 임포트
```python
import numpy as np
import pandas as pd
import os
import matplotlib.pyplot as plt
from PIL import Image
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, Dataset, Subset
from torchvision import datasets, transforms
from sklearn.model_selection import train_test_split
import numpy as np
from copy import deepcopy
import time
import random
import os
```

# cuda가 사용가능한지 출력
```python
# device 설정
device = 'cuda' if torch.cuda.is_available() else 'cpu'
print (device)
```

# 랜덤값 설정
```python
seed = 42 # seed 값 설정
random.seed(seed) # 파이썬 난수 생성기
os.environ['PYTHONHASHSEED'] = str(seed) # 해시 시크릿값 고정
np.random.seed(seed) # 넘파이 난수 생성기

torch.manual_seed(seed) # 파이토치 CPU 난수 생성기
torch.backends.cudnn.deterministic = True # 확정적 연산 사용 설정
torch.backends.cudnn.benchmark = False   # 벤치마크 기능 사용 해제
torch.backends.cudnn.enabled = False        # cudnn 기능 사용 해제

if device == 'cuda':
    torch.cuda.manual_seed(seed) # 파이토치 GPU 난수 생성기
    torch.cuda.manual_seed_all(seed) # 파이토치 멀티 GPU 난수 생성기
```

# 데이터셋 불러오기 및 분류
```python
train_dir = 'data/train'
test_dir = 'data/test1'

# 학습 데이터 디렉토리 내의 모든 .jpg 파일 경로를 리스트로 저장
all_train_files = glob.glob(os.path.join(train_dir, '*.jpg'))

# 테스트 데이터 디렉토리 내의 모든 .jpg 파일 경로를 리스트로 저장
test_list = glob.glob(os.path.join(test_dir, '*.jpg'))

# 학습 데이터 파일 이름에서 라벨을 추출하여 리스트로 저장
# 파일 이름의 형식이 'label.0.jpg'인 경우 label 부분을 추출
train_labels = [path.split('/')[-1].split('.')[0] for path in all_train_files]

# 학습 데이터셋을 학습용(train)과 검증용(validation)으로 분할
train_list, val_list = train_test_split(all_train_files, test_size=0.1, stratify=train_labels, random_state=seed)

# 학습용 데이터 파일 수와 검증용 데이터 파일 수를 출력
print(len(train_list), len(val_list))
```

# 데이터 셋에 예외가 있는지 확인
```python
# 파일 이름을 출력하여 확인
def check_file_list(file_list):
    for file_path in file_list:
        print(f'Processing file: {file_path}')
        label_str = os.path.basename(file_path).split('.')[0]
        if label_str not in ['dog', 'cat']:
            print(f'Warning: Unexpected label {label_str} in file {file_path}')
# train_list와 val_list의 파일 이름을 확인
check_file_list(train_list)
check_file_list(val_list)
```

# 이미지 전처리
```python
input_size = 224
transforms_for_train = transforms.Compose([
    transforms.RandomResizedCrop(input_size, scale=(0.5, 1.0)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomVerticalFlip(),
    transforms.RandomRotation(10),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

transforms_for_val_test = transforms.Compose([
    transforms.Resize(input_size),
    transforms.CenterCrop(input_size),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])
```

# 데이터셋 클래스
```python
class CustomDataset(Dataset):
    def __init__(self, file_list, transform=None, is_test=False):
        self.file_list = file_list
        self.transform = transform
        self.is_test = is_test

    def __len__(self):
        return len(self.file_list)

    def __getitem__(self, idx):
        img_path = self.file_list[idx]
        img = Image.open(img_path).convert('RGB')
        if self.transform is not None:
            img_transform = self.transform(img)

        if self.is_test:
            return img_transform, os.path.basename(img_path)

        label = os.path.basename(img_path).split('.')[0]
        if label == 'dog':
            label = 1
        elif label == 'cat':
            label = 0
        else:
            raise ValueError(f'Unknown label in file {img_path}')

        return img_transform, label
        
dataset_train = CustomDataset(train_list, transform=transforms_for_train)
dataset_valid = CustomDataset(val_list, transform=transforms_for_val_test)
dataset_test = CustomDataset(test_list, transform=transforms_for_val_test, is_test=True)
```

# 데이터 로더
```python
train_batches = DataLoader(dataset=dataset_train, batch_size=64, shuffle=True)
val_batches = DataLoader(dataset=dataset_valid, batch_size=64, shuffle=False)
test_batches = DataLoader(dataset=dataset_test, batch_size=64, shuffle=False)
```

# 전이학습을 위한 pretrained 모델
```python
model = timm.create_model("vit_base_patch32_224_in21k", pretrained=True)
model.head = nn.Sequential(
    nn.Linear(768, 21843, bias=True),
    nn.LeakyReLU(),
    nn.BatchNorm1d(21843),
    nn.Linear(21843, 512, bias=True),
    nn.LeakyReLU(),
    nn.BatchNorm1d(512),
    nn.Linear(512, 1, bias=True),
    nn.Sigmoid()
)
```

# 모델 훈련
```python
model, lowest_loss, train_losses, valid_losses, train_accuracies, valid_accuracies = train_model(model, loss_func, optimizer, 0, 50, train_batches, val_batches)
```

# 예측 수행
```python
def predict(model, data_loader):
    ids = list()
    with torch.no_grad():
        model.eval()
        ret = None
        for img, fileid in data_loader:
            img = img.to(device)
            pred = model(img)
            ids += list(fileid)
            if ret is None:
                ret = pred.cpu().numpy()
            else:
                ret = np.vstack([ret, pred.cpu().numpy()])
    return ret, ids
```

# 캐글 제출 형식에 맞게 예측값 처리
```python
# 캐글 제출 형식에 맞게 예측값 변환
submission = pd.DataFrame({'id': ids, 'label': np.clip(pred, 0.007, 1-0.007).squeeze()})
submission['id'] = submission['id'].str.split('.').str[0].astype(int)
submission.sort_values(by='id', inplace=True)
submission.reset_index(drop=True, inplace=True)
submission.to_csv('submission.csv', index=False)
```

# 제출
![](./images/04.png)
