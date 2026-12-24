---
title: "JDK 17 환경에서 외부 API 이중호출"
categories: jennifer
group: "Java 에이전트"
order: 9
summary: "JDK 17과 Tomcat 10 환경에서 외부 연동 API가 두 번 호출됐습니다."
tags: ["JENNIFER", "JDK"]
---

**확인 정도:** 처리 완료

## 증상

JDK 17과 Tomcat 10 환경에서 외부 연동 API가 두 번 호출됐습니다.

## 원인 (추정)

조치로 볼 때 에이전트의 HttpURLConnection 추적과 JDK 17의 모듈 접근 제한이 관련됩니다. 상세 원인은 확인하지 못했습니다.

## 조치

아래 기동 옵션 2개와 에이전트 고급옵션을 추가했습니다.

```
--add-opens=jdk.management/com.sun.management.internal=ALL-UNNAMED
--add-opens=java.base/sun.net.www=ALL-UNNAMED
trace_http_url_connection = false
```

## 재발 방지

JDK 17 이상 설치 표준에 위 옵션 검토를 넣고, 개통 전 외부 호출 건수를 대조합니다.
