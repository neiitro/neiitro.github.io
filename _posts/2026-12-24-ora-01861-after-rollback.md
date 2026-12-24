---
title: "패치 원복 후 날짜 변환 오류(ORA-01861)"
categories: was
group: "패치·업그레이드·DR"
order: 9
summary: "패치 실패로 원복하고 재기동한 뒤 조회 SQL에서 ORA-01861이 발생함."
tags: ["패치", "DB"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

패치 실패로 원복하고 재기동한 뒤 조회 SQL에서 `ORA-01861`이 발생함.

## 원인 (추정)

SQL이 세션 날짜 형식에 의존함. 기동 셸의 언어 설정이 달라지면서 JDBC 세션의 날짜 형식도 바뀐 것으로 판단.

## 조치

이전과 같은 `LANG`으로 재기동하고 `-Duser.language=ko -Duser.country=KR`을 기동 옵션에 고정하도록 권장.

## 재발 방지

SQL의 `TO_DATE(SYSDATE, ...)`를 `TRUNC(SYSDATE)`로 수정. 기동 계정과 셸 환경을 표준화.
