---
title: "IBM JDK 환경 DiskUsage NPE"
categories: jennifer
group: "Java 에이전트"
order: 8
summary: "IBM JDK 1.8과 WebSphere 환경에서 aries.control.util.DiskUsage NPE가 발생했습니다."
tags: ["JENNIFER", "AIX", "JDK"]
---

**확인 정도:** 처리 완료

## 증상

IBM JDK 1.8과 WebSphere 환경에서 `aries.control.util.DiskUsage` NPE가 발생했습니다.

## 원인

에이전트 버그입니다.

## 조치

에이전트 5.6.4.35 이상으로 업그레이드하도록 권장했습니다.

## 재발 방지

같은 환경에는 5.6.4.35 이상을 설치합니다.
