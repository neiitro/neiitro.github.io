---
title: "PHP 취약점(CVE-2026-109618, CVE-2026-109619)의 OHS 영향"
categories: web
group: "운영·보안"
order: 15
summary: "PHP 원격 코드 실행 취약점(PHP2Shell)이 공개되어 OHS 영향 여부를 점검함."
tags: ["OHS", "보안"]
---

**확인 정도:** 원인 또는 영향 확인

## 증상

PHP 원격 코드 실행 취약점(PHP2Shell)이 공개되어 OHS 영향 여부를 점검함.

## 원인

취약점은 PHP 엔진에 있음. OHS에 PHP를 연동해 실행하는 구성만 대상이며, OHS 기본 CGI 설정만으로는 해당하지 않음.

## 조치

`httpd.conf`와 `ssl.conf`에서 PHP 모듈·FastCGI 연동이 없음을 확인. 하위 설정, `cgi-bin`, 같은 서버의 PHP 설치 여부는 추가 확인 필요. PHP를 쓰고 있다면 8.5.12, 8.4.27, 8.3.36, 8.2.35 이상으로 업데이트.

## 재발 방지

쓰지 않는 CGI 모듈과 `ScriptAlias` 비활성화. 다른 웹서버도 같은 기준으로 점검.

## 참고

* [Rapid7: CVE-2026-109618, CVE-2026-109619](https://www.rapid7.com/blog/post/etr-cve-2026-109618-and-cve-2026-109619-critical-unauthenticated-remote-code-execution-in-php/)
