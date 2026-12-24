---
title: "LLM 프록시 패치 후 에러"
categories: jennifer
group: "인사이트·LLM·MCP"
order: 21
summary: "LLM 프록시(server.llm)를 패치한 뒤 에러가 발생했습니다."
tags: ["JENNIFER", "패치", "LLM"]
---

**확인 정도:** 처리 완료

## 증상

LLM 프록시(server.llm)를 패치한 뒤 에러가 발생했습니다.

## 원인

1.4.x부터 H2 DB 버전이 바뀌어 기존 데이터 마이그레이션이 필요했고, `llm_proxy_uuid` 형식도 맞지 않았습니다.

## 조치

마이그레이션과 UUID 수정 후 1.4.8을 적용했습니다.

## 재발 방지

대화 기록을 유지하려면 마이그레이션 스크립트를 먼저 실행합니다. UUID는 `uuidgen`으로 만든 8-4-4-4-12 형식을 씁니다.
