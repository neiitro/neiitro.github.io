---
title: "Node.js: 자동배포 후 파드 재기동 반복"
categories: jennifer
group: ".NET·PHP·Node.js 에이전트"
order: 16
summary: "Kubernetes 자동배포를 적용한 뒤 파드가 반복해서 재기동됐습니다."
tags: ["JENNIFER", "Kubernetes", "Node.js", "배포"]
---

**확인 정도:** 처리 완료

## 증상

Kubernetes 자동배포를 적용한 뒤 파드가 반복해서 재기동됐습니다.

## 원인

`jennifer.toml`의 문자열 값에 따옴표가 빠졌습니다.

## 조치

`log_to = "stderr"`로 수정했습니다.

## 재발 방지

배포 전에 toml 문법을 검사합니다.
