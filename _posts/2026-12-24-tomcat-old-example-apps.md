---
title: "구버전 웹앱 복사 후 일부 애플리케이션 기동 실패"
categories: was
group: "Tomcat"
order: 44
summary: "JDK 1.6 Tomcat의 웹앱을 Tomcat 9로 복사한 뒤 /balancer와 /jsp-examples가 기동하지 못함."
tags: ["Tomcat"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

JDK 1.6 Tomcat의 웹앱을 Tomcat 9로 복사한 뒤 `/balancer`와 `/jsp-examples`가 기동하지 못함.

## 원인

두 앱은 구버전 Tomcat의 예제 앱으로 Tomcat 9와 호환되지 않음.

## 조치

예제 앱을 `webapps` 밖으로 옮기고 업무 앱의 배포 완료 로그를 확인하도록 권장.

## 재발 방지

이관할 업무 앱만 선별해 복사. 예제 앱과 원본 백업 디렉터리를 `webapps`에 두지 않음.
