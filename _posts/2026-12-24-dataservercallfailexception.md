---
title: "통계 조회 시 DataServerCallFailException"
categories: jennifer
group: "서버"
order: 4
summary: "통계 조회가 30초를 넘기면 DataServerCallFailException이 발생했습니다."
tags: ["JENNIFER"]
---

**확인 정도:** 처리 완료

## 증상

통계 조회가 30초를 넘기면 `DataServerCallFailException`이 발생했습니다.

## 원인

애플리케이션 이름이 약 300만 건까지 늘어 조회가 지연됐습니다.

## 조치

타임아웃은 변경할 수 없어 애플리케이션 네이밍 설정을 점검하도록 권장했습니다.

## 재발 방지

URL의 가변 값이 애플리케이션 이름에 들어가지 않게 설정하고 이름 건수를 주기적으로 확인합니다.
