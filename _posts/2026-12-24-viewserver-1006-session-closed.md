---
title: "뷰서버 1006 Session Closed 로그 반복"
categories: jennifer
group: "서버"
order: 5
summary: "뷰서버 로그에 1006 Session Closed가 반복됩니다."
tags: ["JENNIFER"]
---

**확인 정도:** 처리 완료

## 증상

뷰서버 로그에 `1006 Session Closed`가 반복됩니다.

## 원인

브라우저와 뷰서버 사이의 웹소켓 연결이 네트워크 문제로 끊겼습니다.

## 조치

모니터링 데이터 수집에는 영향이 없습니다.

## 재발 방지

화면 끊김이 함께 보이면 중간 프록시·방화벽의 유휴 연결 시간을 점검합니다.
