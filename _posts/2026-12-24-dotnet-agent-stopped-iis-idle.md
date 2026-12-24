---
title: ".NET: 에이전트가 Stopped로 표시"
categories: jennifer
group: ".NET·PHP·Node.js 에이전트"
order: 13
summary: "요청이 없는 동안 에이전트가 Stopped로 표시됩니다."
tags: ["JENNIFER", ".NET"]
---

**확인 정도:** 원인 확인, 해결 방법 정리

## 증상

요청이 없는 동안 에이전트가 Stopped로 표시됩니다.

## 원인

IIS 기본 정책상 `w3wp.exe`는 20분간 요청이 없거나 1,740분 연속 실행되면 종료됩니다. 에이전트는 첫 요청이 들어와야 다시 기동됩니다.

## 조치

고급옵션 `startup_url`과 `startup_duration`(기본 60초)으로 주기 호출을 설정하도록 권장했습니다.

## 재발 방지

IIS 신규 설치 체크리스트에 이 옵션을 넣습니다.
