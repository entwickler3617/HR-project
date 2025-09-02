# HR 시스템 프론트엔드 프로토타입

Vue 3, Vite, Pinia, Vue Router, TailwindCSS 기반의 HR 시스템 프론트엔드 프로토타입입니다.
이 프로젝트는 HR 시스템의 핵심 공통 기능과 CRUD 샘플 화면을 제공하여 개발자들이 빠르게 확장 개발할 수 있도록 돕는 것을 목표로 합니다.

## 1. 프로젝트 개요

- **기술 스택**: Vue 3, Vite, Pinia, Vue Router, Axios, TailwindCSS
- **주요 기능**:
    - JWT 기반 인증을 가정한 로그인 화면
    - 5개의 CRUD 조회 샘플 페이지 (직원, 부서, 권한, 공지사항, 로그)
    - 공통 유틸리티 (날짜 변환, 유효성 검사, 다국어 지원 등)
    - Pinia를 사용한 상태 관리
- **목표**: HR 시스템 전반에서 재사용 가능한 공통 모듈 및 UI 프로토타입을 제공합니다.

## 2. 개발 환경 설정

### 사전 요구사항

- [Node.js](https://nodejs.org/) (LTS 버전 권장)

### 설치 절차

1.  **프로젝트 클론 또는 다운로드 후, 해당 폴더로 이동합니다.**

2.  **필요한 npm 패키지를 설치합니다.**
    ```shell
    npm install
    ```
    이 명령은 `package.json`에 명시된 Vite, Vue, Pinia, Vue Router, Axios, TailwindCSS 등 모든 의존성 라이브러리를 설치합니다.

## 3. 실행 및 접속 방법

1.  **개발 서버를 실행합니다.**
    ```shell
    npm run dev
    ```

2.  **웹 브라우저에서 아래 주소로 접속합니다.**
    -   터미널에 표시되는 `Local:` URL (일반적으로 `http://localhost:5173`)

## 4. 주요 구현 내용

### 페이지 (5개)

-   `src/pages/Login.vue`: 로그인 UI
-   `src/pages/EmployeeList.vue`: 직원 목록 및 상세 조회
-   `src/pages/DepartmentList.vue`: 부서 목록 및 상세 조회
-   `src/pages/RoleList.vue`: 권한 목록 조회
-   `src/pages/BoardList.vue`: 공지사항 목록 조회
-   `src/pages/LogList.vue`: 시스템 로그 조회

### 공통 기능

-   `src/utils`: 날짜(`dateUtil.js`), 유효성 검사(`validationUtil.js`) 등 공통 유틸리티
-   `src/store/auth.js`: Pinia를 사용한 인증 상태 관리 (로그인/로그아웃)
-   `src/locales/messages.js`: 다국어 지원(i18n)을 위한 메시지 파일 (한/영)

## 5. 테스트 절차

현재 프로젝트에는 단위 테스트 또는 E2E 테스트가 구성되어 있지 않습니다.

향후 [Vitest](https://vitest.dev/)와 같은 Vite 기반의 빠른 단위 테스트 도구를 도입하여 컴포넌트 및 유틸리티 함수에 대한 테스트 코드를 작성하는 것을 권장합니다.

## 6. 다음 단계

-   백엔드 API 연동 (로그인, CRUD 데이터 처리)
-   등록, 수정, 삭제 기능 구현
-   라우터 가드(Router Guard)를 이용한 인증 기반 페이지 접근 제어
-   단위 테스트 및 E2E 테스트 코드 작성
-   TailwindCSS 상세 설정 및 전체 UI 디자인 시스템 적용
-   `main.js`에 라우터, Pinia, i18n 인스턴스 설정 및 전역 등록

## 7. 프로젝트 구조

```
F:/HR_PROJECT/WORKSPACE
├── .vscode/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── locales/
│   │   └── messages.js       # 다국어 메시지
│   ├── pages/
│   │   ├── BoardList.vue     # 공지사항 목록
│   │   ├── DepartmentList.vue# 부서 목록
│   │   ├── EmployeeList.vue  # 직원 목록
│   │   ├── LogList.vue       # 로그 목록
│   │   ├── Login.vue         # 로그인
│   │   └── RoleList.vue      # 권한 목록
│   ├── router/
│   │   └── index.js          # Vue Router 설정
│   ├── store/
│   │   └── auth.js           # Pinia 스토어 (인증)
│   ├── utils/
│   │   ├── dateUtil.js       # 날짜 유틸
│   │   └── validationUtil.js # 유효성 검사 유틸
│   ├── App.vue               # 최상위 컴포넌트
│   ├── main.js               # 애플리케이션 진입점
│   └── style.css             # 전역 스타일 및 TailwindCSS
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js         # PostCSS 설정
├── README.md
├── tailwind.config.js        # TailwindCSS 설정
└── vite.config.js            # Vite 설정
```


