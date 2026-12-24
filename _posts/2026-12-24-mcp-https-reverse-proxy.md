---
title: "제니퍼 MCP의 HTTPS 미지원"
categories: jennifer
group: "인사이트·LLM·MCP"
order: 26
summary: "AWS DevOps Agent는 HTTPS 주소만 등록할 수 있는데 제니퍼 MCP는 HTTP로만 열립니다."
tags: ["JENNIFER", "MCP"]
---

**확인 정도:** 원인 확인, 해결 방법 정리

## 증상

AWS DevOps Agent는 HTTPS 주소만 등록할 수 있는데 제니퍼 MCP는 HTTP로만 열립니다.

## 원인

LLM 프록시에 자체 HTTPS 설정이 없습니다.

## 조치

앞단의 ALB나 Nginx에서 HTTPS를 받아 프록시의 HTTP 포트로 전달하도록 구성했습니다.

## 재발 방지

프록시 포트는 앞단 장비에서만 접근하도록 제한합니다. 앞단에서 인증 헤더가 제거되지 않게 하고 타임아웃을 충분히 둡니다.
