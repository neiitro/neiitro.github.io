---
title: "파일 다운로드 집중으로 OutOfMemoryError 발생"
categories: was
group: "성능·자원 장애"
order: 22
summary: "몇 분 사이에 실행 스레드가 급증하고 OutOfMemoryError로 WebLogic이 자동 종료됨."
tags: ["WebLogic", "메모리"]
---

**확인 정도:** 서비스는 복구, 근본 원인은 추정

## 증상

몇 분 사이에 실행 스레드가 급증하고 OutOfMemoryError로 WebLogic이 자동 종료됨.

## 원인 (추정)

다운로드·엑셀 기능이 파일 전체를 메모리(`byte[]`)에 올린 것으로 판단. 다운로드 스레드들이 힙의 약 90%를 점유함. 장시간 누수 패턴은 없었음.

## 조치

재기동으로 복구. 다운로드 로직 점검과 힙 증설을 권고.

## 재발 방지

스트리밍 전송, 조회 건수 상한, 동시 다운로드 제한 적용. 힙 증설은 완화책으로만 사용.
