---
title: "web.xml 스키마 검증 오류로 배포 실패"
categories: was
group: "기동·설정·배포·연계"
order: 32
summary: "배포 시 web.xml에서 cvc-complex-type.2.3 오류가 발생함."
tags: ["배포"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

배포 시 `web.xml`에서 `cvc-complex-type.2.3` 오류가 발생함.

## 원인

`<web-app>` 바로 아래에 허용되지 않는 문자가 있음. 복사 과정에서 들어온 특수 공백이나 깨진 주석으로 추정.

## 조치

`cat -A`로 숨은 문자를 찾아 제거하고 재배포하도록 권장.

## 재발 방지

설정 파일을 워드프로세서로 편집하지 않음. 배포 전에 `xmllint`로 검사.
