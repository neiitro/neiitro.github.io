---
title: "WebLogic 12c 업그레이드 후 IOException"
categories: jennifer
group: "Java 에이전트"
order: 10
summary: "WebLogic 12c로 업그레이드한 뒤 IOException이 발생했습니다."
tags: ["JENNIFER", "WebLogic"]
---

**확인 정도:** 처리 완료

## 증상

WebLogic 12c로 업그레이드한 뒤 `IOException`이 발생했습니다.

## 원인

연결이 먼저 끊긴 broken pipe입니다. 먼저 끊긴 이유는 확인하지 못했습니다.

## 조치

애플리케이션 로그를 확인하도록 권장했습니다.

## 재발 방지

클라이언트, 웹서버, WAS의 타임아웃 값을 비교합니다.
