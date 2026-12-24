---
title: "AIX에서 OHS 공유 라이브러리 로딩 실패"
categories: web
group: "OHS 설치·패치"
order: 9
summary: "OHS 기동 시 libclntshcore.a를 읽지 못해 0509-153, 0509-026 input or output error가 발생하고 exit 255로 종료됨."
tags: ["OHS", "AIX"]
---

**확인 정도:** 원인 미확정, 확인 방법 정리

## 증상

OHS 기동 시 `libclntshcore.a`를 읽지 못해 `0509-153`, `0509-026 input or output error`가 발생하고 exit 255로 종료됨.

## 원인 (추정)

라이브러리 파일 손상 또는 디스크·파일시스템 I/O 오류. DB Client 19c 패치 중 파일 복사가 끊겼을 가능성도 있음.

## 조치

`file`, `dump -H`, `cksum` 비교와 `errpt` 점검을 권장. 디스크가 정상이면 같은 패치 수준의 정상 서버 파일을 바이너리 모드로 복사한 뒤 `slibclean` 후 재기동.

## 재발 방지

패치 직후 주요 라이브러리의 크기와 체크섬 확인. 작업 전 `errpt`와 디스크 상태 점검.
