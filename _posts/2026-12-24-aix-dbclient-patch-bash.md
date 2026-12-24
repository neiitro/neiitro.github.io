---
title: "DB Client 19c 패치 스크립트에서 /bin/bash 없음 오류"
categories: web
group: "OHS 설치·패치"
order: 10
summary: "AIX에서 패치 34761383의 changePerm.sh 실행 중 rbScript.sh를 찾을 수 없다는 오류로 롤백 단계가 멈춤."
tags: ["AIX", "패치", "DB"]
---

**확인 정도:** 해결 확인

## 증상

AIX에서 패치 34761383의 `changePerm.sh` 실행 중 `rbScript.sh`를 찾을 수 없다는 오류로 롤백 단계가 멈춤.

## 원인

`rbScript.sh`가 `/bin/bash`를 사용하는데 AIX에 bash가 없었음.

## 조치

`ksh ./rbScript.sh <ORACLE_HOME>`으로 직접 실행해 해결.

## 재발 방지

AIX 작업 전에 스크립트 첫 줄의 셸 경로가 있는지 확인. 이 패치는 `opatch lsinventory`에 나오지 않으므로 라이브러리 버전(`libnnz19`)으로 적용 여부 확인.
