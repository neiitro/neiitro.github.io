---
title: "WebLogic JSP 컴파일 디렉토리 위치와 캐시 초기화"
categories: was
group: "기동·설정·배포·연계"
order: 37
summary: JSP나 클래스를 고쳤는데 반영되지 않을 때 확인할 작업 디렉토리와 초기화 순서입니다.
tags: ["WebLogic"]
---

JSP나 클래스를 수정했는데 화면에 반영되지 않으면, WebLogic이 이전에 컴파일해 둔 결과를 계속 쓰고 있을 수 있습니다. 서버를 중지하고 작업 디렉토리를 비운 뒤 다시 기동하면 새로 컴파일됩니다.

## 작업 디렉토리 위치

```text
$DOMAIN_HOME/servers/<서버명>/tmp/_WL_user/<애플리케이션명>/<임의 문자열>/
```

JSP를 컴파일한 클래스는 그 아래 `jsp_servlet` 디렉토리에 있습니다. `index.jsp`라면 `__index.class`처럼 앞에 `__`가 붙습니다.

| 디렉토리 | 용도 |
|---|---|
| `tmp/_WL_user/` | 업무 애플리케이션의 JSP 컴파일 결과와 압축 해제본 |
| `tmp/_WL_internal/` | 관리 콘솔 등 WebLogic 내부 애플리케이션 |
| `stage/` | stage 모드로 배포할 때 복사된 배포 원본 |

프로세스의 현재 디렉토리와는 다릅니다. 표준 스크립트로 기동했다면 현재 디렉토리는 보통 `$DOMAIN_HOME`이고, `pwdx <PID>`로 확인할 수 있습니다.

## 캐시 초기화

1. 대상 서버를 중지합니다.
2. 삭제할 경로가 맞는지 확인합니다.

   ```bash
   ls -ld "$DOMAIN_HOME/servers/<서버명>/tmp/_WL_user/<애플리케이션명>"
   ```

3. 해당 애플리케이션의 디렉토리만 삭제합니다.

   ```bash
   rm -rf "$DOMAIN_HOME/servers/<서버명>/tmp/_WL_user/<애플리케이션명>"
   ```

4. 서버를 기동하고 화면을 확인합니다.

**기동 중인 서버에서는 삭제하지 마세요.** 클래스 로딩 오류가 날 수 있습니다. `$DOMAIN_HOME`이 비어 있으면 엉뚱한 경로가 지워질 수 있으니 2번을 건너뛰지 않는 것이 좋습니다.

## 컴파일 위치 바꾸기

`WEB-INF/weblogic.xml`에서 지정합니다.

```xml
<weblogic-web-app xmlns="http://xmlns.oracle.com/weblogic/weblogic-web-app">
  <jsp-descriptor>
    <keepgenerated>true</keepgenerated>
    <working-dir>/app/jsp_work</working-dir>
  </jsp-descriptor>
</weblogic-web-app>
```

`keepgenerated`를 `true`로 두면 변환된 `.java` 소스가 남아 컴파일 오류를 분석하기 쉽습니다. 운영 환경에서는 `false`를 권장합니다.
