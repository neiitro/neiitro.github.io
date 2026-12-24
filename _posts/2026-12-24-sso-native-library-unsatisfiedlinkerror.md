---
title: "패치 후 SSO 로그인에서 전자서명 라이브러리 로딩 실패"
categories: was
group: "패치·업그레이드·DR"
order: 5
summary: "SSO 로그인의 인증서 검증 단계에서 UnsatisfiedLinkError와 no <라이브러리명> in java.library.path가 발생함."
tags: ["SSL/TLS", "패치"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

SSO 로그인의 인증서 검증 단계에서 `UnsatisfiedLinkError`와 `no <라이브러리명> in java.library.path`가 발생함.

## 원인 (추정)

패치 과정에서 기동 스크립트의 네이티브 라이브러리 경로가 빠졌거나 파일 배치가 바뀜.

## 조치

패치 전후 기동 스크립트를 비교하고 `-Djava.library.path` 또는 `LD_LIBRARY_PATH`에 경로를 복구하도록 권장.

## 재발 방지

사용자 설정은 `setUserOverrides.sh`로 분리. 패치 후 점검 항목에 로그인과 전자서명 추가.
