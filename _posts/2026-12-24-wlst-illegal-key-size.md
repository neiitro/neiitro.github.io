---
title: "도메인 생성 중 Illegal key size 오류"
categories: was
group: "패치·업그레이드·DR"
order: 14
summary: "WLST로 도메인을 만들 때 InvalidKeyException: Illegal key size가 발생함."
tags: ["WebLogic"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

WLST로 도메인을 만들 때 `InvalidKeyException: Illegal key size`가 발생함.

## 원인

사용한 JDK의 암호화 정책이 AES 128비트로 제한됨.

## 조치

JDK 8u161 이상을 쓰거나 `crypto.policy=unlimited`로 설정하고, 일부 생성된 도메인을 정리한 뒤 다시 실행하도록 권장.

## 재발 방지

WebLogic 버전별 인증 JDK를 사용(12.2.1.4는 8u211 이상). 생성 스크립트에 관리자 비밀번호를 평문으로 남기지 않음.
