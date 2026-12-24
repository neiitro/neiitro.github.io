---
title: "리포트 서버 HTTPS 호출의 인증서 이름 불일치"
categories: was
group: "기동·설정·배포·연계"
order: 39
summary: "애플리케이션 라이선스 교체 후 리포트 솔루션에서 ERS-90001 resource not found가 발생함."
tags: ["SSL/TLS"]
---

**확인 정도:** 원인 또는 영향 확인

## 증상

애플리케이션 라이선스 교체 후 리포트 솔루션에서 `ERS-90001 resource not found`가 발생함.

## 원인

애플리케이션이 IP 주소로 HTTPS를 호출하는데 서버 인증서의 SAN에 그 IP가 없음.

## 조치

호출 주소를 인증서의 도메인으로 바꾸고 필요하면 `/etc/hosts`에 등록하도록 권장.

## 재발 방지

연계 URL에 IP를 직접 쓰지 않음. 교체 작업 전후 설정 파일 비교. 호스트명 검증은 비활성화하지 않음.
