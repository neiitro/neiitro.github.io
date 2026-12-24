---
title: "패치 후 ServletServlet 제거로 배포 실패"
categories: was
group: "패치·업그레이드·DR"
order: 3
summary: "WebLogic 14.1.1.0 패치 후 weblogic.servlet.ServletServlet 관련 오류가 발생함."
tags: ["WebLogic", "패치", "배포"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

WebLogic 14.1.1.0 패치 후 `weblogic.servlet.ServletServlet` 관련 오류가 발생함. 벤더 문서상 이 설정이 남아 있으면 애플리케이션 전체가 배포되지 않음.

## 원인

사용 중단 예정이던 ServletServlet이 보안 패치로 제거됨.

## 조치

쓰지 않으면 `web.xml`의 매핑을 삭제하고, 쓰고 있으면 서블릿별 명시 매핑이나 Front Controller 방식으로 수정하도록 권장(KB921323). 패치를 유지한 우회 방법은 없음.

## 재발 방지

패치 전에 `web.xml`에서 사용 중단 기능을 검색. Front Controller는 허용 목록으로만 분기.
