---
title: "점검 이미지로 전환되지 않거나 내부 포트로 리다이렉트"
categories: web
group: "운영·보안"
order: 12
summary: "점검 이미지 전환 규칙을 넣었지만 HTTPS 접속에는 업무 화면이 표시됨."
tags: ["OHS"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

점검 이미지 전환 규칙을 넣었지만 HTTPS 접속에는 업무 화면이 표시됨. SSL 설정에도 넣자 URL에 내부 포트 8443이 붙어 타임아웃 발생.

## 원인

`httpd.conf`의 규칙은 SSL VirtualHost에 상속되지 않음. 리다이렉트 대상을 상대 경로로 쓰면 OHS가 자신의 내부 포트로 URL을 만듦.

## 조치

규칙을 `ssl.conf`의 SSL VirtualHost 안에 넣고 대상을 포트 없는 전체 URL로 지정하도록 권장.

## 재발 방지

HTTP와 HTTPS용 점검 설정을 미리 만들고 `curl -kI`로 `Location` 값을 확인. 작업 후 원복 절차까지 문서화.
