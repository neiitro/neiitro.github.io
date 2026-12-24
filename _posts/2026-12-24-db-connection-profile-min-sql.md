---
title: "DB 커넥션 프로파일 과다"
categories: jennifer
group: "Java 에이전트"
order: 11
summary: "min_sql로 SQL 수집은 줄었지만 DB_OPEN/CLOSE_CONNECTION이 계속 수집됐습니다."
tags: ["JENNIFER", "DB"]
---

**확인 정도:** 처리 완료

## 증상

`min_sql`로 SQL 수집은 줄었지만 `DB_OPEN/CLOSE_CONNECTION`이 계속 수집됐습니다.

## 원인

매번 DB 연결을 새로 맺는 구조이며, `min_sql`은 커넥션 프로파일에 적용되지 않습니다.

## 조치

connection 모니터링을 끄도록 권장했습니다.

## 재발 방지

가능하면 커넥션 풀 사용을 검토합니다.
