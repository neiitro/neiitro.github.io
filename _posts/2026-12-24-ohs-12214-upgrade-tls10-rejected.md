---
title: "OHS 12.2.1.4 업그레이드 후 WebLogic 12.1.3의 HTTPS 호출 실패"
categories: web
group: "TLS·SSL"
order: 1
summary: "SSLProtocol ALL이 12.2.1.2에서는 TLS 1.0~1.2, 12.2.1.4에서는 TLS 1.2만 뜻해 TLS 1.0 호출이 거부됨."
tags: ["OHS", "WebLogic", "SSL/TLS"]
---

**확인 정도:** 사내 테스트로 재현, 벤더 확인 중이며 운영 적용 전

## 증상

OHS를 12.2.1.2에서 12.2.1.4로 올린 뒤, WebLogic 12.1.3(IBM Java 7)이 OHS로 거는 HTTPS 호출이 핸드셰이크 단계에서 실패함. OHS를 12.2.1.2로 원복하면 정상.

* OHS: `OHS:2079 Client SSL handshake error, nzos_Handshake returned 29019`
* WebLogic: `java.io.IOException: Connection closed, EOF detected`

## 원인 (추정)

WebLogic은 TLS 1.0으로 호출하는데 12.2.1.4는 TLS 1.2만 허용해 공통 버전이 없어진 것으로 판단. `SSLProtocol ALL`이라는 같은 설정도 버전에 따라 뜻이 다름.

| OHS 버전 | `SSLProtocol ALL`의 의미 |
|---|---|
| 12.2.1.2 | TLS 1.0, 1.1, 1.2 |
| 12.2.1.4 | TLS 1.2만 |

두 버전 모두 `ALL`로 두고 호출한 사내 테스트에서도 같은 결과가 나옴.

| 호출 조건 | 12.2.1.2 | 12.2.1.4 |
|---|---|---|
| TLS 1.0 | 성공 | 실패 |
| TLS 1.2 | 성공 | 성공 |
| TLS 1.0 (12.2.1.4에 TLS 1.0 허용 후) | 성공 | 성공 |

## 조치

우선 OHS를 원복해 서비스를 정상화함. 재작업 때는 아래 중 하나를 적용할 예정.

1안(권장). WebLogic이 TLS 1.2로 호출하도록 JVM 옵션 추가. 재기동 필요.

```
-Dweblogic.security.SSL.minimumProtocolVersion=TLSv1.2
```

IBM Java 7에서 이 옵션만으로 충분한지는 확인 중.

2안(임시). OHS 12.2.1.4에서 TLS 1.0 허용. 보안 수준이 낮아지므로 1안이 어려울 때만 사용.

```
SSLProtocol +TLSv1 +TLSv1.1 +TLSv1.2
```

12.2.1.4에서는 `ALL`로 되돌려도 TLS 1.0이 켜지지 않으므로 직접 적어야 함.

## 재발 방지

업그레이드 전에 기본값과 `ALL` 같은 별칭의 의미가 바뀌었는지 매뉴얼로 확인. OHS를 호출하는 쪽의 JDK와 TLS 버전을 미리 조사하고 테스트 OHS로 호출 시험. JVM 옵션은 재기동 후 `ps`로 적용 여부 확인.

## 참고

* [OHS 12.2.1.4 SSLProtocol 지시어](https://docs.oracle.com/en/middleware/fusion-middleware/web-tier/12.2.1.4/administer-ohs/ohs-module-directives.html)
* [OHS 12.2.1.2 SSLProtocol 지시어](https://docs.oracle.com/middleware/12212/webtier/administer-ohs/directives.htm)
