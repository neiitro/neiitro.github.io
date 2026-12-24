---
title: "OPatch 실행 실패와 업그레이드 경로 오타"
categories: was
group: "패치·업그레이드·DR"
order: 10
summary: "OPatch가 JDK를 찾지 못하거나 UnsupportedClassVersionError로 실패함."
tags: ["OPatch"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

OPatch가 JDK를 찾지 못하거나 `UnsupportedClassVersionError`로 실패함. 다른 제품의 Oracle Home을 조회하거나, 업그레이드 후에도 OPatch 버전이 그대로인 사례도 있음.

## 원인

기본 Java가 구버전이거나 `ORACLE_HOME`·인벤토리가 다른 홈을 가리킴. 버전이 그대로였던 건은 `oracle_home` 경로 오타로 별도 디렉터리에 설치된 것이 원인.

## 조치

`-jdk`, `-oh`, `-invPtrLoc`를 명시해 실행하고, 올바른 경로로 OPatch 업그레이드를 다시 실행하도록 권장.

## 재발 방지

경로를 변수로 지정하고 `ls`로 먼저 확인. 패치 전에 `opatch version`과 `lsinventory` 결과 저장.
