---
title: "Node.js: jennifer.toml 위치 미인식"
categories: jennifer
group: ".NET·PHP·Node.js 에이전트"
order: 17
summary: "지정한 위치의 jennifer.toml을 읽지 못했습니다."
tags: ["JENNIFER", "Node.js"]
---

**확인 정도:** 처리 완료

## 증상

지정한 위치의 `jennifer.toml`을 읽지 못했습니다.

## 원인

`JENNIFER_CONFIG_PATH`에 디렉토리를 지정했습니다. 이 값은 파일 전체 경로여야 합니다.

## 조치

파일 전체 경로로 수정했습니다.

## 재발 방지

개정된 설치 가이드를 따릅니다.
