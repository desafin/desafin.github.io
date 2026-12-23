---
title: "로아커 불량 검출 프로젝트"
pubDate: 2024-03-29T06:03:07.124Z
cover: "./images/06.png"
velogSlug: "로아커-불량-검출-프로젝트"
project:
  name: "로아커 파손 불량 검출"
  summary: "웨하스 과자 사진에서 윤곽선의 넓이를 재어, 깨져서 넓이가 줄어든 과자를 불량으로 판정하는 프로그램"
  stack: ["Python", "OpenCV"]
  order: 3
---

# PPT
![](./images/01.png)
![](./images/02.png)![](./images/03.png)
![](./images/04.png)
![](./images/05.png)
![](./images/06.png)
![](./images/07.png)
![](./images/08.png)
![](./images/09.png)
![](./images/10.png)
![](./images/11.png)
![](./images/12.png)
![](./images/13.png)
![](./images/14.png)
![](./images/15.png)
![](./images/16.png)
![](./images/17.png)
![](./images/18.png)
![](./images/19.png)
![](./images/20.png)
![](./images/21.png)
# 파이썬 코드
```python
import cv2
import numpy as np
import os


image_path = "./"
image_extension = ".png"


image_files = [
    filename
    for filename in os.listdir(image_path)
    if filename.endswith(image_extension)
]


for image_file in image_files:
    RGBimage = cv2.imread(os.path.join(image_path, image_file))



    image_gray = cv2.cvtColor(RGBimage, cv2.COLOR_BGR2GRAY)
    cv2.imshow("image_gray",image_gray)


 
    _, binary_image = cv2.threshold(image_gray, 50, 255, cv2.THRESH_BINARY)
    cv2.imshow("binary_image", binary_image)


    kernel = np.ones((5, 5), np.uint8)
    opening = cv2.morphologyEx(binary_image, cv2.MORPH_OPEN, kernel)
    cv2.imshow("opening", opening)

    contours, _ = cv2.findContours(opening, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)


    contour_image = RGBimage.copy()
    cv2.drawContours(contour_image, contours, -1, (0, 255, 0), 2)
    cv2.imshow("contour_image", contour_image)


    max_contour = max(contours, key=cv2.contourArea)
    area = cv2.contourArea(max_contour)



    index = 0
    totalcontourArea = 0



    text = f"MAXArea: {area}"
    cv2.putText(contour_image, text, (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)


    for i, contour in enumerate(contours):
        contour_area = cv2.contourArea(contour)
        if 200 < contour_area < 99000:
            totalcontourArea=totalcontourArea + contour_area
            index=index+1

            M = cv2.moments(contour)
            if M["m00"] != 0:
                cX = int(M["m10"] / M["m00"])
                cY = int(M["m01"] / M["m00"])
            else:
                cX, cY = 0, 0

            index_text = f"Contour {index}: Area {contour_area:.2f}"
            cv2.putText(contour_image, index_text, (cX - 70, cY), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 0, 0), 2)

    LOSS=totalcontourArea/98000*100

    print(totalcontourArea)
    print(LOSS)

    if 150 > LOSS > 96:
        cv2.putText(contour_image, "PASS", (10, 60), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 0, 0), 2)
    else:
        cv2.putText(contour_image, "FAIL", (10, 60), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)

    cv2.putText(contour_image, "totalcontourArea:"+str(int(totalcontourArea)) , (10, 90), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
    cv2.putText(contour_image, "LOSS:"+str(int(totalcontourArea/98000*100)) , (10, 120), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)


    cv2.imshow("Contour Image with Area", contour_image)
    cv2.waitKey(0)



cv2.destroyAllWindows()
```

# CPP코드

```cpp
#include "../Common/Common.h"
#include <vector>
#include <filesystem>


int imgindex = 0;

int main()
{
    std::string image_path = "./";  
    std::string image_extension = ".png";

    std::vector<std::string> image_files;

 
    for (const auto& entry : std::filesystem::directory_iterator(image_path))
    {
        if (entry.path().extension() == image_extension)
        {
            image_files.push_back(entry.path().string());
        }
    }

    for (const auto& image_file : image_files)
    {
        cv::Mat RGBimage = cv::imread(image_file);

        cv::Mat image_gray;
        cv::cvtColor(RGBimage, image_gray, cv::COLOR_BGR2GRAY);


        cv::Mat binary_image;
        cv::threshold(image_gray, binary_image, 50, 255, cv::THRESH_BINARY);

   
        cv::Mat kernel = cv::getStructuringElement(cv::MORPH_RECT, cv::Size(5, 5));
        cv::Mat opening;
        cv::morphologyEx(binary_image, opening, cv::MORPH_OPEN, kernel);

 
        std::vector<std::vector<cv::Point>> contours;
        cv::findContours(opening, contours, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);


        cv::Mat contour_image = RGBimage.clone();
        cv::drawContours(contour_image, contours, -1, cv::Scalar(0, 255, 0), 2);

  
        double max_area = 0;
        int max_contour_index = 0;
        for (int i = 0; i < contours.size(); i++)
        {
            double area = cv::contourArea(contours[i]);
            if (area > max_area)
            {
                max_area = area;
                max_contour_index = i;
            }
        }
        cv::putText(contour_image, "max_contourArea:"+ to_string(max_area), cv::Point(10, 25), cv::FONT_HERSHEY_SIMPLEX, 1, cv::Scalar(255, 0, 0), 2);

        double total_contour_area = 0;
        int index = 0;

        for (int i = 0; i < contours.size(); i++)
        {
            
            double contour_area = cv::contourArea(contours[i]);
            if (contour_area > 100 && contour_area < 99000)
            {
                index = index + 1;
                total_contour_area += contour_area;

         
                cv::Moments M = cv::moments(contours[i]);
                double cX = 0, cY = 0;
                if (M.m00 != 0)
                {
                    cX = M.m10 / M.m00;
                    cY = M.m01 / M.m00;
                }

                std::string index_text = "Contour " + std::to_string(i) + ": Area " + std::to_string(contour_area);
                cv::putText(contour_image, index_text, cv::Point(cX - 70, cY), cv::FONT_HERSHEY_SIMPLEX, 0.5, cv::Scalar(255, 0, 0), 2);
            }
        }

        double LOSS = total_contour_area / 98000 * 100;

        std::cout << "Total Contour Area: " << total_contour_area << std::endl;
        std::cout << "LOSS: " << LOSS << std::endl;

        if (LOSS > 97 && LOSS < 150)
        {
            cv::putText(contour_image, "PASS", cv::Point(10, 60), cv::FONT_HERSHEY_SIMPLEX, 1, cv::Scalar(255, 0, 0), 2);
        }
        else
        {
            cv::putText(contour_image, "FAIL", cv::Point(10, 60), cv::FONT_HERSHEY_SIMPLEX, 1, cv::Scalar(0, 0, 255), 2);
        }

        cv::putText(contour_image, "Total Contour Area: " + std::to_string(static_cast<int>(total_contour_area)), cv::Point(10, 90), cv::FONT_HERSHEY_SIMPLEX, 1, cv::Scalar(0, 0, 255), 2);
        cv::putText(contour_image, "LOSS: " + std::to_string(static_cast<int>(total_contour_area / 98000 * 100)), cv::Point(10, 120), cv::FONT_HERSHEY_SIMPLEX, 1, cv::Scalar(0, 0, 255), 2);

        std::string result_filename = std::to_string(imgindex) + ".png";
        //cv::imwrite(result_filename, contour_image);


        cv::imshow("Contour Image with Area", contour_image);
        imgindex++;

        cv::waitKey(0);
    }

    cv::destroyAllWindows();

    return 0;
}

```

# 깃허브 링크
https://github.com/desafin/find_loacker_error
