---
title: "로케일 설정 차이로 인한 오류와 한글 깨짐"
categories: was
group: "기동·설정·배포·연계"
order: 31
summary: "Solaris에서 ko_KR.EUC is unsupported 메시지와 웹 화면 한글 깨짐이 발생함."
tags: ["WebLogic", "인코딩"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

Solaris에서 `ko_KR.EUC is unsupported` 메시지와 웹 화면 한글 깨짐이 발생함. 다른 환경에서는 인스턴스 3개 중 1개만 로케일 문제로 서비스가 정상 동작하지 않음.

## 원인 (추정)

OS 로케일 이름 오류 또는 인스턴스별 기동 환경 차이. Solaris 건의 JVM 인코딩은 EUC-KR로 정상이어서, 화면 깨짐은 응답 문자셋이나 JSP 인코딩 문제일 가능성이 큼.

## 조치

정상 인스턴스와 `LANG`, `file.encoding`을 비교해 맞추고 응답의 `Content-Type`과 JSP 인코딩을 확인하도록 권장.

## 재발 방지

로케일을 기동 스크립트에 고정해 모든 인스턴스에 동일 적용. `setDomainEnv.sh` 변경은 도메인 전체에 적용되는 점 확인.
