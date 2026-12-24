---
title: "웹 화면에 “No backend server available” 표시"
categories: web
group: "운영·보안"
order: 13
summary: "웹 화면에 No backend server available for connection: timed out after 40 seconds or idempotent set to OFF가 표시됨."
tags: ["WebLogic"]
---

**확인 정도:** 원인 미확정, 확인 방법 정리

## 증상

웹 화면에 `No backend server available for connection: timed out after 40 seconds or idempotent set to OFF`가 표시됨.

## 원인 (추정)

웹서버 플러그인이 WebLogic에 연결하지 못한 상태. WebLogic 중지, 과부하, 방화벽, 플러그인 주소 오류가 후보.

## 조치

서버 상태, Stuck Thread·OOM 로그, 웹서버에서 WAS 포트로의 직접 접속을 차례로 확인하도록 권장.

## 재발 방지

WAS 상태와 스레드 풀 모니터링. 간헐적으로 발생하면 재기동 전에 스레드 덤프 확보.
