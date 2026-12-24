---
title: "OHS 도메인 생성 실패와 Node Manager 미기동"
categories: web
group: "OHS 설치·패치"
order: 7
summary: "WLST 도메인 생성 스크립트가 1행에서 SyntaxError로 실패."
tags: ["OHS"]
---

**확인 정도:** 해결 확인

## 증상

WLST 도메인 생성 스크립트가 1행에서 `SyntaxError`로 실패. 이후 Node Manager 프로세스는 있으나 5556 포트가 열리지 않음.

## 원인

스크립트에 템플릿 경로만 있고 WLST 명령이 없었음. 포트 문제는 VM의 엔트로피 부족으로 Java 난수 초기화(`/dev/random`)가 대기한 것으로 판단.

## 조치

`readTemplate()`·`addTemplate()` 형식으로 스크립트 수정. `java.security`의 난수 소스를 `file:/dev/./urandom`으로 바꾸고 Node Manager 재기동.

## 재발 방지

검증된 도메인 생성 스크립트를 표준으로 관리. VM 설치 절차에 난수 소스 설정 포함.
