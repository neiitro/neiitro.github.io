---
title: "Tomcat 9 신규 설치 후 기동 오류"
categories: was
group: "Tomcat"
order: 42
summary: "BASEDIR environment variable is needed, AJP 커넥터 기동 실패, Address already in use가 차례로 발생함."
tags: ["Tomcat", "AIX"]
---

**확인 정도:** 해결 확인

## 증상

`BASEDIR environment variable is needed`, AJP 커넥터 기동 실패, `Address already in use`가 차례로 발생함.

## 원인

`CATALINA_HOME`을 인식하지 못함. Tomcat 9.0.31부터 필수인 AJP `secret`이 없었음. 이전 프로세스가 포트를 점유함.

## 조치

기동·종료 스크립트에 경로를 지정하고 AJP 설정을 수정하도록 권장. 기존 프로세스는 종료 후 재기동.

## 재발 방지

AJP를 쓰지 않으면 비활성화하고, 쓰면 `secret` 설정. `secretRequired="false"`는 로컬 주소로 제한한 경우에만 사용. AIX의 포트는 `.포트번호` 형식으로 확인.
