---
title: "OHS 12.1.3에서 AES Cipher 설정 시 SSL 기동 실패"
categories: web
group: "TLS·SSL"
order: 3
summary: "RC4·DES를 빼고 TLS_RSA_WITH_AES_*만 지정하면 OHS-2056으로 SSL 포트가 열리지 않음."
tags: ["OHS", "SSL/TLS"]
---

**확인 정도:** 원인 또는 영향 확인

## 증상

RC4·DES를 빼고 `TLS_RSA_WITH_AES_*`만 지정하면 `OHS-2056`으로 SSL 포트가 열리지 않음. 3DES를 섞으면 기동되지만 3DES로만 협상됨.

## 원인

OHS 12.1.3은 Cipher 이름 체계가 달라 `TLS_` 접두어 이름을 인식하지 못함. 처음에는 “AES 미지원”으로 판단했으나 추가 시험에서 이름 문제로 확인됨.

## 조치

아래 이름으로 바꿔 AES·GCM 협상을 확인함. 단, RSA 인증서로 ECDHE와 GCM을 함께 쓰는 조합은 12.1.3에서 지원되지 않음.

```
SSLProtocol nzos_Version_1_2
SSLCipherSuite ECDHE_RSA_WITH_AES_256_CBC_SHA,ECDHE_RSA_WITH_AES_128_CBC_SHA,RSA_WITH_AES_256_GCM_SHA384,RSA_WITH_AES_128_GCM_SHA256,SSL_RSA_WITH_AES_256_CBC_SHA,SSL_RSA_WITH_AES_128_CBC_SHA
```

## 재발 방지

버전별 공식 문서의 Cipher 이름을 사용하고, 변경 후 `openssl s_client`로 Cipher를 하나씩 확인. ECDHE+GCM이 필요하면 12.2.1.x 이상으로 업그레이드.
