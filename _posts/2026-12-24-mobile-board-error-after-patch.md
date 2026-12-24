---
title: "패치 후 모바일 앱 게시판 상세 조회 오류"
categories: was
group: "패치·업그레이드·DR"
order: 7
summary: "모바일 앱에서 게시판 상세를 열면 일반 오류 팝업이 표시되고 WebLogic 로그에는 오류가 없음."
tags: ["WebLogic", "패치"]
---

**확인 정도:** 원인 미확정, 확인 방법 정리

## 증상

모바일 앱에서 게시판 상세를 열면 일반 오류 팝업이 표시되고 WebLogic 로그에는 오류가 없음.

## 원인 (추정)

WebView 업데이트로 인한 쿠키·세션 문제, TLS 변경, 요청 필터링 강화가 후보.

## 조치

웹서버와 WebLogic의 access log, OS·WebView 버전별 재현, 실제 응답 본문을 확인하도록 권장.

## 재발 방지

패치 후 점검에 모바일 앱 주요 화면 포함. access log 상시 기록.
