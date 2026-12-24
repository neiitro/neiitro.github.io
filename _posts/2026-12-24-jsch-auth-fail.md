---
title: "SFTP 연계 인증 실패"
categories: was
group: "기동·설정·배포·연계"
order: 38
summary: "문서 수신 스케줄러가 JSchException: Auth fail로 SFTP 접속에 실패함."
tags: ["WebLogic"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

문서 수신 스케줄러가 `JSchException: Auth fail`로 SFTP 접속에 실패함. 첫 문의는 WebLogic 패치 이후였고, 별도의 HTTP 연결 거부도 함께 보였음.

## 원인 (추정)

계정·비밀번호·키 문제 또는 구버전 JSch 0.1.54와 SFTP 서버의 서명 알고리즘 불일치. WebLogic 자체 오류로 보이지 않음.

## 조치

SFTP 서버 인증 로그 확인과 같은 계정의 직접 접속 시험을 권장. 계정 잠금을 막기 위해 스케줄러 일시 중지 권장.

## 재발 방지

유지보수되는 JSch로 교체. 연계 계정 만료와 상대 서버 보안 변경을 사전에 공유.
