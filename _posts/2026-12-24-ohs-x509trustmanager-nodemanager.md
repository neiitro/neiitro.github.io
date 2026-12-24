---
title: "OHS 엔진 교체 후 Node Manager 접속 단계에서 SSL 오류"
categories: web
group: "OHS 설치·패치"
order: 8
summary: "OHS를 12.2.1.4 엔진으로 교체한 뒤 No X509TrustManager implementation available로 nmConnect가 실패하고 OHS가 기동되지 않음."
tags: ["OHS", "SSL/TLS"]
---

**확인 정도:** 해결 확인

## 증상

OHS를 12.2.1.4 엔진으로 교체한 뒤 `No X509TrustManager implementation available`로 `nmConnect`가 실패하고 OHS가 기동되지 않음.

## 원인

여러 계정이 엔진 하나를 공유하는데, 내장 JDK가 특정 계정 소유여서 다른 계정이 보안 파일을 읽지 못함.

## 조치

내장 JDK에 755 권한을 부여하고 도메인 안의 이전 엔진 경로를 새 경로로 치환.

## 재발 방지

엔진 교체 후 모든 기동 계정으로 JDK 실행 확인. 권한은 755보다 그룹 한정(`chmod -R g+rX`) 권장. 이전 경로가 남았는지 `grep`으로 확인.
