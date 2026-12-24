---
title: "setDomainEnv.sh 실행 시 JAVA_VENDOR 오류"
categories: was
group: "기동·설정·배포·연계"
order: 36
summary: "setDomainEnv.sh가 JAVA_VENDOR 미정의 오류로 중단되고 WLST 클래스도 찾지 못함."
tags: ["WebLogic"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

`setDomainEnv.sh`가 `JAVA_VENDOR` 미정의 오류로 중단되고 WLST 클래스도 찾지 못함.

## 원인

셸의 `nounset`(`set -u`) 옵션이 켜져 있어 정의되지 않은 변수를 참조할 때 중단됨.

## 조치

`set +u`를 실행하거나 `JAVA_VENDOR`를 먼저 지정한 뒤 다시 실행하도록 권장.

## 재발 방지

운영 계정 프로파일의 셸 옵션 확인. 작업용 셸 환경 표준화.
