---
title: "패치 후 서드파티 라이브러리 NoSuchMethodError"
categories: was
group: "패치·업그레이드·DR"
order: 2
summary: "WebLogic 보안 패치 후 애플리케이션에서 라이브러리 오류가 발생함."
tags: ["WebLogic", "패치"]
---

**확인 정도:** 해결 확인

## 증상

WebLogic 보안 패치 후 애플리케이션에서 라이브러리 오류가 발생함. 한 곳에서는 `com.nimbusds.jose.Payload` 생성자를 찾지 못하는 오류로 확인됨.

## 원인

패치가 WebLogic에 포함된 nimbus-jose-jwt, json-smart 등의 버전을 올려, 애플리케이션이 쓰던 예전 API가 없어짐.

## 조치

패치 전 버전의 해당 JAR를 `EXT_PRE_CLASSPATH`에 추가해 먼저 로드되게 함.

## 재발 방지

패치 전에 애플리케이션이 WebLogic 포함 라이브러리를 쓰는지 확인. 장기적으로 애플리케이션이 필요한 버전을 직접 포함. 이 방식은 WebLogic 코어 클래스 오류에는 쓰지 않음.
