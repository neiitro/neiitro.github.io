---
title: "AIX에서 OHS 12.2.1.4 설치기 JVM 크래시"
categories: web
group: "OHS 설치·패치"
order: 4
summary: "사일런트 설치 약 90% 지점에서 설치기 내장 IBM J9 JVM이 Segmentation error로 종료됨."
tags: ["OHS", "AIX", "JVM 크래시"]
---

**확인 정도:** 해결 확인

## 증상

사일런트 설치 약 90% 지점에서 설치기 내장 IBM J9 JVM이 Segmentation error로 종료됨. 같은 설치 파일이 다른 서버에서는 정상.

## 원인 (추정)

설치기 힙이 512MB로 작아 대량 클래스 로딩 중 J9 VM 코어(`libj9vm29.so`)의 결함이 드러난 것으로 판단. JIT를 꺼도 같은 크래시가 발생함.

## 조치

설치 잔여물을 지우고 `env -i`로 환경변수를 비운 뒤 `-J-Xmx4096m`을 지정해 설치 완료.

## 재발 방지

AIX에서 설치기 실행 시 `-J-Xmx4096m`과 `env -i`를 표준 옵션으로 사용.
