---
title: "Node.js: PM2 환경에서 에이전트 미동작"
categories: jennifer
group: ".NET·PHP·Node.js 에이전트"
order: 15
summary: "PM2로 실행한 애플리케이션에서 에이전트가 동작하지 않았습니다."
tags: ["JENNIFER", "Node.js"]
---

**확인 정도:** 처리 완료

## 증상

PM2로 실행한 애플리케이션에서 에이전트가 동작하지 않았습니다.

## 원인

`NODE_OPTIONS`로 에이전트를 지정했습니다.

## 조치

PM2 설정의 `node_args`로 변경했습니다.

## 재발 방지

PM2 내용이 추가된 개정 설치 가이드를 따릅니다.
