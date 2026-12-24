---
title: "AIX의 Tomcat 9 JVM 크래시"
categories: was
group: "Tomcat"
order: 43
summary: "Tomcat이 배포 중 Segmentation error로 종료되어 shutdown.sh가 Connection refused로 실패함."
tags: ["Tomcat", "AIX", "JVM 크래시"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

Tomcat이 배포 중 Segmentation error로 종료되어 `shutdown.sh`가 `Connection refused`로 실패함.

## 원인

2019년 빌드 IBM Java 8의 JIT 컴파일러가 Tomcat 리소스 클래스를 컴파일하다 크래시함.

## 조치

메서드 하나를 JIT에서 제외했으나 같은 패키지에서 재발함. 패키지 단위 제외(`-Xjit:exclude={org/apache/catalina/webresources/*}`)로 넓혀 적용(결과 미확인).

## 재발 방지

IBM Java 8 최신 Fix Pack 적용 또는 Tomcat 전용 최신 JDK 사용. 운영에서 `-Xint`는 사용하지 않음.
