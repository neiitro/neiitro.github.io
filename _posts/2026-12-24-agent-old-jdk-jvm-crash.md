---
title: "Tomcat 기동 중 JVM Crash"
categories: jennifer
group: "Java 에이전트"
order: 7
summary: "에이전트를 설치한 뒤 Tomcat 기동 중 JVM이 비정상 종료됐습니다."
tags: ["JENNIFER", "Tomcat", "JVM 크래시"]
---

**확인 정도:** 처리 완료

## 증상

에이전트를 설치한 뒤 Tomcat 기동 중 JVM이 비정상 종료됐습니다.

## 원인

JDK 1.8.0\_31이 지나치게 오래된 버전이었습니다.

## 조치

JDK 업그레이드를 권장했습니다.

## 재발 방지

에이전트 설치 전에 JDK의 세부 업데이트 버전까지 확인합니다.
