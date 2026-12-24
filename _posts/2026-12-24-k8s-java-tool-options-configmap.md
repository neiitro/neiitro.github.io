---
title: "ConfigMap의 JAVA_TOOL_OPTIONS가 무시됨"
categories: jennifer
group: "Kubernetes"
order: 19
summary: "ConfigMap으로 넣은 JVM 옵션이 웹훅 삽입 후 적용되지 않았습니다."
tags: ["JENNIFER", "Kubernetes"]
---

**확인 정도:** 처리 완료

## 증상

ConfigMap으로 넣은 JVM 옵션이 웹훅 삽입 후 적용되지 않았습니다.

## 원인

웹훅이 `envFrom`(`configMapRef`) 방식의 값을 인식하지 못합니다.

## 조치

`env`와 `configMapKeyRef` 방식으로 바꿨습니다. 0.5.6 이상에서는 기존 값 뒤에 추가됩니다.

## 재발 방지

해당 변수는 `configMapKeyRef`로만 지정합니다.
