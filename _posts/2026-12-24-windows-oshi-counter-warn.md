---
title: "Windows 성능 카운터 조회 실패 로그"
categories: jennifer
group: "서버"
order: 6
summary: "Windows 데이터서버에 CPU 성능 카운터 조회 실패 WARN 로그가 반복됩니다."
tags: ["JENNIFER", "Windows"]
---

**확인 정도:** 처리 완료

## 증상

Windows 데이터서버에 CPU 성능 카운터 조회 실패 WARN 로그가 반복됩니다. 수집은 정상입니다.

## 원인

사용 중인 oshi 라이브러리의 한계입니다.

## 조치

`conf/logback.xml`에 `<logger name="oshi" level="ERROR" />`를 추가했습니다.

## 재발 방지

서버를 재설치하거나 이관할 때 이 설정도 함께 옮깁니다.
