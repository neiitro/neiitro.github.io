---
title: "관리 서버 포트 전환 후 ServerIdentity 검증 실패"
categories: was
group: "패치·업그레이드·DR"
order: 18
summary: "기존 관리 서버를 내리고 신규 관리 서버가 같은 포트를 쓰자 ServerIdentity failed validation, downgrading to anonymous가 기록됨."
tags: ["WebLogic"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

기존 관리 서버를 내리고 신규 관리 서버가 같은 포트를 쓰자 `ServerIdentity failed validation, downgrading to anonymous`가 기록됨.

## 원인 (추정)

기존 도메인의 매니지드 서버나 모니터링 도구가 같은 주소로 계속 접속함. 도메인 자격증명이 달라 검증에 실패함.

## 조치

접속 주체를 확인해 기존 매니지드 서버를 중지하거나 관리 서버 주소를 바꿈.

## 재발 방지

포트를 재사용하기 전에 기존 도메인의 모든 프로세스를 종료. 관리 포트 접근을 방화벽으로 제한.
