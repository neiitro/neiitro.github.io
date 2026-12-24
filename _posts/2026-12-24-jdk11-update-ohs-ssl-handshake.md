---
title: "연계 서버 JDK 업그레이드 후 OHS SSL 핸드셰이크 실패"
categories: web
group: "TLS·SSL"
order: 2
summary: "연계 서버의 JDK 11을 보안 업데이트한 뒤 특정 OHS와의 API 통신에서만 SSLHandshakeException 발생."
tags: ["OHS", "SSL/TLS", "JDK"]
---

**확인 정도:** 조치 방향 정리, 적용 결과는 미확인

## 증상

연계 서버의 JDK 11을 보안 업데이트한 뒤 특정 OHS와의 API 통신에서만 `SSLHandshakeException` 발생. 다른 OHS와의 통신은 정상.

## 원인 (추정)

JDK 11.0.30부터 `TLS_RSA_*` Cipher가 기본 차단됨. 문제 서버는 Cipher 설정이 기본값과 달라 이 계열로만 협상되어 공통 Cipher가 없어진 것으로 판단. OS의 OpenSSL 0.9는 OHS가 자체 SSL 라이브러리를 쓰므로 무관.

## 조치

`ssl.conf`의 `SSLCipherSuite`를 ECDHE 계열이 포함된 값으로 바꾸고 재기동 후 업무 테스트하도록 권장. OHS 12.1.3에 쓸 이름은 [관련 글]({{ "/web/ohs-1213-aes-cipher-name/" | relative_url }}) 참고.

## 재발 방지

표준 `ssl.conf`를 정해 전 서버에 동일 적용하고 변경 이력 기록. JDK 업그레이드 전에 `jdk.tls.disabledAlgorithms`와 서버 Cipher 목록 비교.
