---
title: "이중화 2번 서버 기동 시 AssertionError"
categories: was
group: "기동·설정·배포·연계"
order: 30
summary: "1번 서버는 정상인데 2번 서버만 AssertionError: InvocationTargetException으로 기동하지 못함."
tags: ["WebLogic"]
---

**확인 정도:** 원인 미확정, 확인 방법 정리

## 증상

1번 서버는 정상인데 2번 서버만 `AssertionError: InvocationTargetException`으로 기동하지 못함.

## 원인 (추정)

이 메시지는 다른 예외를 감싼 것임. 보안 파일 불일치, 남은 락 파일, LDAP 손상, 환경 차이가 후보.

## 조치

가장 안쪽 `Caused by`를 확인하고 1번 서버의 `security` 폴더와 비교하도록 권장.

## 재발 방지

2번 서버는 `pack -managed=true`와 `unpack`으로 구성. JDK와 패치 수준을 동일하게 유지.
