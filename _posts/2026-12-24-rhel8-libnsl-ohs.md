---
title: "RHEL 8 계열에서 libnsl 누락으로 OHS 설치·기동 실패"
categories: web
group: "OHS 설치·패치"
order: 6
summary: "OHS 12.1.3 설치 중 libocci.so 링크 오류로 중단됨."
tags: ["OHS"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

OHS 12.1.3 설치 중 `libocci.so` 링크 오류로 중단됨. 별도의 DR 서버에서는 OHS 기동이 `exit status = 127`로 실패함.

## 원인

RHEL 8부터 `libnsl.so.1`(libnsl 패키지)이 기본 설치되지 않음.

## 조치

glibc와 같은 버전의 `libnsl`을 설치해 설치 완료. DR 서버에도 같은 패키지 설치를 권장.

## 재발 방지

설치 전 필수 패키지 목록에 `libnsl` 추가. DR 구축 시 운영과 `rpm -qa` 목록 비교. `libnsl.so.2`를 심볼릭 링크로 대체하지 않음.
