---
title: "서버는 정상인데 WebLogic 콘솔 접속 실패"
categories: was
group: "기동·설정·배포·연계"
order: 27
summary: "PC에서 콘솔에 접속하면 ERR_CONNECTION_ABORTED가 발생함."
tags: ["WebLogic"]
---

**확인 정도:** 원인 미확정, 확인 방법 정리

## 증상

PC에서 콘솔에 접속하면 `ERR_CONNECTION_ABORTED`가 발생함. 서버 내부 `curl`은 302로 정상 응답함.

## 원인 (추정)

PC와 WebLogic 사이의 OS 방화벽, 서버 보안 솔루션 또는 중간 장비가 연결을 끊음.

## 조치

방화벽 규칙과 보안 에이전트를 확인하고 `tcpdump`로 차단 지점을 찾음.

## 재발 방지

신규 관리 포트를 열 때 네트워크 방화벽과 서버 보안 정책을 함께 신청.
