---
title: "끊긴 DB 커넥션 할당으로 SQLException 발생"
categories: was
group: "성능·자원 장애"
order: 25
summary: "BEA-001594와 connection is already closed 오류로 화면 조회가 실패함."
tags: ["WebLogic", "DB"]
---

**확인 정도:** 원인 미확정, 확인 방법 정리

## 증상

`BEA-001594`와 `connection is already closed` 오류로 화면 조회가 실패함.

## 원인 (추정)

방화벽 유휴 시간 초과 등으로 물리 연결이 끊겼는데 커넥션 풀이 이를 모르고 할당함.

## 조치

인스턴스를 순차 재기동해 커넥션을 새로 생성함.

## 재발 방지

Test Connections On Reserve와 검증 쿼리 설정. Test Frequency를 방화벽 유휴 시간보다 짧게 지정. 다음에는 재기동 대신 데이터소스 Reset 사용.
