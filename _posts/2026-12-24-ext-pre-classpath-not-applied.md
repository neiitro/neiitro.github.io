---
title: "추가한 JAR가 CLASSPATH에 반영되지 않음"
categories: was
group: "기동·설정·배포·연계"
order: 35
summary: "setDomainEnv.sh에 CLASSPATH와 EXT_PRE_CLASSPATH를 넣었지만 적용되지 않음."
tags: ["WebLogic"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

`setDomainEnv.sh`에 `CLASSPATH`와 `EXT_PRE_CLASSPATH`를 넣었지만 적용되지 않음.

## 원인

스크립트가 뒤에서 `CLASSPATH`를 다시 조립하므로 설정 위치가 맞지 않으면 무시됨. 구분자가 `::`로 겹친 것은 미적용 원인이 아니지만 현재 디렉터리가 추가됨.

## 조치

`setUserOverrides.sh`에 `EXT_PRE_CLASSPATH`를 설정하도록 권장.

## 재발 방지

재기동 후 기동 로그의 `CLASSPATH`로 확인. 변수명 오타와 둥근 따옴표, 중복 콜론 점검.
