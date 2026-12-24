---
title: "Pod가 Error 상태로 남음"
categories: jennifer
group: "Kubernetes"
order: 20
summary: "제니퍼 화면에서 Pod는 Error, 컨테이너는 Terminated, 재시작은 0회로 계속 표시됩니다."
tags: ["JENNIFER", "Kubernetes"]
---

**확인 정도:** 원인 확인, 해결 방법 정리

## 증상

제니퍼 화면에서 Pod는 Error, 컨테이너는 Terminated, 재시작은 0회로 계속 표시됩니다.

## 원인

컨테이너가 HTTP 요청 타임아웃(`Client.Timeout exceeded while awaiting headers`)으로 종료됐고, `restartPolicy: Never`라 다시 시작되지 않았습니다. 제니퍼는 쿠버네티스 상태를 그대로 표시한 것입니다. 타임아웃의 원인은 확인하지 못했습니다.

## 조치

대상 주소와의 연결을 먼저 해결한 뒤 재실행하고, 남은 Pod는 삭제하도록 권장했습니다.

## 재발 방지

Job은 `ttlSecondsAfterFinished`, CronJob은 `failedJobsHistoryLimit`로 실패한 Pod를 자동 정리합니다. 네트워크 정책과 프록시 예외 설정도 점검합니다.
