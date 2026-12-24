---
title: "JDK 롤백 후 HmacSHA256 오류로 기동 실패"
categories: was
group: "패치·업그레이드·DR"
order: 12
summary: "AIX에서 WebLogic 엔진과 IBM JDK 8을 원복했지만 기동 초기에 HmacSHA256 초기화가 실패함."
tags: ["WebLogic", "AIX", "JDK"]
---

**확인 정도:** 해결 확인

## 증상

AIX에서 WebLogic 엔진과 IBM JDK 8을 원복했지만 기동 초기에 `HmacSHA256` 초기화가 실패함.

## 원인

JDK 본체는 되돌렸으나 `/etc/java8_64`의 보안 설정은 업그레이드 상태로 남아 서로 맞지 않음.

## 조치

`/etc/java8_64`를 업그레이드 전 상태로 맞춘 뒤 해결됨.

## 재발 방지

`/usr/java8_64`와 `/etc/java8_64`를 함께 백업. 롤백 후 `jrunscript`로 HmacSHA256 동작 확인. 압축 해제형 JDK를 별도 경로에 두고 `JAVA_HOME`만 바꾸는 방식 권장.
