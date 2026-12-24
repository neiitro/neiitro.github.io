---
title: "AWS Bedrock 연동 시 400 오류"
categories: jennifer
group: "인사이트·LLM·MCP"
order: 22
summary: "도구 실행 후 응답 단계에서 400 오류가 발생했습니다."
tags: ["JENNIFER", "LLM"]
---

**확인 정도:** 처리 완료

## 증상

도구 실행 후 응답 단계에서 400 오류가 발생했습니다.

## 원인

Converse API 요청에 `toolConfig`가 누락됐습니다.

## 조치

프록시 1.4.7에서 수정됐습니다.

## 재발 방지

1.4.7 이상을 사용하고 model ID에는 inference profile ID를 넣습니다.
