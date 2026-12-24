---
title: "AIX에서 OHS 패치 중 OPatch JVM 크래시"
categories: web
group: "OHS 설치·패치"
order: 5
summary: "OPatch 적용 중 JVM이 크래시로 종료됨."
tags: ["OHS", "AIX", "OPatch", "패치", "JVM 크래시"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

OPatch 적용 중 JVM이 크래시로 종료됨. 서로 다른 작업에서 2회 발생.

## 원인

IBM Java 8의 JIT 컴파일러(`libj9jit29.so`)가 `PomProcessor` 클래스를 컴파일하다 비정상 종료. 힙 부족이 원인인 [관련 글]({{ "/web/aix-ohs-installer-jvm-crash/" | relative_url }})와는 다른 문제.

## 조치

해당 클래스만 JIT에서 제외하도록 권장: `-Xjit:exclude={com/oracle/cie/gdr/maven/PomProcessor.*}`. JIT를 모두 끄면 프롬프트까지 1시간 넘게 걸림.

## 재발 방지

패치 전에 IBM Java 8을 최신 Fix Pack으로 업데이트. 크래시가 나면 javacore의 `Compiling method`부터 확인. 링크 단계에서 `Ctrl+C`로 중단하지 않음.
