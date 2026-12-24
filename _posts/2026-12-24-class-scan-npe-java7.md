---
title: "클래스 스캔 중 NullPointerException으로 배포 실패"
categories: was
group: "기동·설정·배포·연계"
order: 33
summary: "서버는 RUNNING이지만 애플리케이션이 BEA-149205와 NullPointerException으로 초기화되지 않음."
tags: ["WebLogic", "배포"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

서버는 RUNNING이지만 애플리케이션이 `BEA-149205`와 `NullPointerException`으로 초기화되지 않음.

## 원인 (추정)

WebLogic 12.1.1과 Java 7이 해석하지 못하는 클래스가 포함됨. Java 8 이상으로 컴파일된 라이브러리, `module-info.class`, 0바이트 클래스가 후보.

## 조치

최근 변경 이력과 라이브러리 목록을 요청하고, 추가된 라이브러리를 이전 버전으로 되돌리는 방안을 권장.

## 재발 방지

빌드 대상 버전을 운영 JDK에 맞춤. 라이브러리 추가 시 지원 Java 버전 확인.
