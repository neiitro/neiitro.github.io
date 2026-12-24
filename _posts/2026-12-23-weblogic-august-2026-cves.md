---
title: "WebLogic 2026년 8월 보안 패치: Core 취약점 9건 정리"
categories: was
group: "보안"
order: 45
summary: 인증 없이 서버 장악이 가능한 9.8점 4건을 포함한 WebLogic Server 취약점 9건과 대응 순서입니다.
tags: ["WebLogic", "패치", "보안"]
---

Oracle은 2026년 8월 18일 Critical Security Patch Update에서 WebLogic Server 취약점 9건을 수정했습니다. 이 가운데 9.8점 4건은 **인증 없이** 원격에서 비교적 쉽게 서버를 장악할 수 있어 먼저 조치해야 합니다.

## 취약점 목록

| CVE | CVSS | 프로토콜 | 필요한 권한 | 영향 |
|---|---|---|---|---|
| CVE-2026-60702 | 9.9 | T3, IIOP | 낮은 권한 계정 | 서버 장악 |
| CVE-2026-60672 | 9.8 | T3, IIOP | 없음 | 서버 장악 |
| CVE-2026-60696 | 9.8 | T3, IIOP | 없음 | 서버 장악 |
| CVE-2026-60698 | 9.8 | IIOP | 없음 | 서버 장악 |
| CVE-2026-60977 | 9.8 | RMI | 없음 | 서버 장악 |
| CVE-2026-60699 | 8.6 | T3, IIOP | 없음 | 데이터 유출 |
| CVE-2026-60680 | 8.1 | HTTP | 낮은 권한 계정 | 데이터 변조, 서비스 중단 |
| CVE-2026-60415 | 8.1 | T3, IIOP | 없음 | 서버 장악(공격 난도 높음) |
| CVE-2026-60679 | 7.5 | T3, IIOP | 낮은 권한 계정 | 서버 장악(공격 난도 높음) |

영향 버전은 12.2.1.4.0, 14.1.1.0.0, 14.1.2.0.0, 15.1.1.0.0입니다. CVE-2026-60977은 15.1.1.0.0에 해당하지 않습니다.

점수가 가장 높은 것은 60702지만 계정이 필요합니다. 외부에 노출된 서버라면 계정 없이 공격할 수 있는 9.8점 4건이 더 급합니다.

## 대응 순서

1. 현재 버전과 적용된 패치를 확인합니다.

   ```bash
   $ORACLE_HOME/OPatch/opatch lspatches
   ```

2. 8월 패치만 따로 적용하기보다 **최신 패치**를 검토합니다. 10월 정기 패치(CPU)에서도 WebLogic의 9.8점 취약점이 추가로 수정되었습니다.
3. 검증 환경에 먼저 적용한 뒤 운영에 반영합니다.

## 바로 패치할 수 없다면

WebLogic 연결 필터로 신뢰할 수 없는 곳에서 오는 T3와 IIOP 접속을 막습니다. 관리 콘솔에서 도메인의 **Security > Filter**로 이동해 설정합니다.

* **Connection Filter:** `weblogic.security.net.ConnectionFilterImpl`
* **Connection Filter Rules:**

  ```text
  <허용할 내부 대역> * * allow t3 t3s iiop iiops
  0.0.0.0/0 * * deny t3 t3s iiop iiops
  ```

규칙은 위에서부터 차례로 적용됩니다. Admin 서버, Managed 서버, 배포 도구, T3로 접속하는 업무 시스템이 허용 대역에서 빠지면 통신이 끊기므로 먼저 목록을 확인하세요.

이 방법은 임시 조치입니다. HTTP를 이용하는 60680은 막지 못하므로 패치를 대신할 수 없습니다.

## 참고

* [Oracle Critical Security Patch Update, August 2026](https://www.oracle.com/security-alerts/cspuaug2026.html)
* [Oracle Critical Patch Update, October 2026](https://www.oracle.com/security-alerts/cpuoct2026.html)
