# React Complete Guide · 학습 기록

React Complete Guide 강의 내용을 실습하며 React의 핵심 개념을 익히는 저장소입니다.

## 학습 프로젝트

각 `secXX-*` 폴더는 **독립적으로 설치하고 실행하는 프로젝트**입니다. 저장소 루트에는 공통 실행용 `package.json`이 없으므로, 실습할 섹션으로 이동한 뒤 명령을 실행합니다.

| 섹션                                                                                           | 프로젝트                                       | 주요 학습 내용                                                  |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------- |
| [sec03-investment-calculator](./sec03-investment-calculator/)                                  | 투자 조건 입력과 연도별 투자 결과 계산         | 컴포넌트 분리, props, `useState`, 입력값에 따른 결과 계산       |
| [sec05-tic-tac-toe](./sec05-tic-tac-toe/)                                                      | 플레이어 이름 변경, 턴 기록, 승패 판정, 재시작 | 상태 끌어올리기, 불변성, 상태에서 값 도출하기                   |
| [sec06-styling](./sec06-styling/)                                                              | 로그인 입력 화면 스타일링                      | CSS와 입력 상태에 따른 UI 표현                                  |
| [sec08-refs](./sec08-refs/)                                                                    | 목표 시간에 맞춰 멈추는 타이머 게임            | Ref, 타이머 제어, 결과 모달                                     |
| [sec09-practice: 20Project-project-management](./sec09-practice%20Project-project-management/) | 프로젝트 및 할 일 추가·삭제                    | 상태 설계, 재사용 컴포넌트, 모달, Tailwind CSS                  |
| [sec10-prop-drillingReducer](./sec10-prop-drillingReducer/)                                    | 상품 목록과 장바구니 수량 관리                 | Prop Drilling, Context API, `useReducer`                        |
| [sec11-side-effect-useEffect](./sec11-side-effect-useEffect/)                                  | 방문할 장소 선택과 로컬 저장                   | `useEffect`, 정리 함수, 위치 정보, `localStorage`               |
| [sec12-practice: 20Project-quizApp](./sec12-practice%20Project-quizApp/)                       | 제한 시간이 있는 객관식 퀴즈와 결과 화면       | 타이머, Effect, 답변 상태와 문항 전환                           |
| [sec13-react-optimization](./sec13-react-optimization/)                                        | 카운터와 변경 이력                             | 렌더링 흐름, `useMemo`, `useCallback`, `key`를 통한 상태 초기화 |
| [sec15-http](./sec15-http/)                                                                    | 서버와 연동하는 장소 선택 앱                   | 데이터 조회·저장, 로딩·오류 처리, 커스텀 Hook                   |
| [sec17-react-form](./sec17-react-form/)                                                        | 로그인·회원가입 폼 예제                        | 입력값 관리, 유효성 검사, `FormData`, 커스텀 Hook               |
| [sec18-react-form-action](./sec18-react-form-action/)                                          | 의견 등록과 찬성·반대 투표                     | `useActionState`, `useFormStatus`, `useOptimistic`              |
| [sec19-project-food-order](./sec19-project-food-order/)                                        | 음식 메뉴 조회 및 주문 API 예제                | HTTP 데이터 조회, 컴포넌트 구성, Express API                    |
| [sec20-redux](./sec20-redux/)                                                                  | 리덕스 기초                                    | Redux tookit, dispatch, state & action, Slice                   |
| [sec21-redux-advanced](./sec21-redux-advanced)                                                 | 리덕스 고급                                    | Redux Devtools, Thunk                                           |
| [sec22-router](./sec22-router/), [sec22-2-router-advanced](./sec22-2-router-advanced/)         | 라우터                                        | Router v9                                |

## 기술 스택

| 구분           | 사용 기술                                 |
| -------------- | ----------------------------------------- |
| UI             | React 19, React DOM 19                    |
| 언어           | JavaScript, JSX 중심                      |
| 개발 서버·빌드 | Vite 4, 섹션 18은 Vite 5                  |
| 스타일         | CSS, Tailwind CSS 3(섹션 09)              |
| 상태 관리      | React Hooks, Context API, Reducer         |
| 백엔드         | Node.js, Express 4(섹션 15·18·19)         |
| 데이터 저장    | 브라우저 `localStorage`, 백엔드 JSON 파일 |

버전은 각 프로젝트의 `package.json` 선언을 기준으로 요약했습니다. 세부 의존성은 해당 폴더의 `package.json`과 `package-lock.json`에서 확인할 수 있습니다.

## 시작하기

Node.js와 npm이 필요합니다. Git으로 저장소를 복제하려면 Git과 해당 저장소에 대한 접근 권한도 필요합니다. ZIP으로 받은 경우 압축을 푼 폴더에서 시작합니다.

### 1. 저장소 준비

```bash
git clone https://github.com/hyerimhan/react-complete-guide-course-resources.git
cd react-complete-guide-course-resources
```

### 2. 원하는 프로젝트 실행

예를 들어 틱택토 프로젝트는 다음과 같이 실행합니다.

```bash
cd sec05-tic-tac-toe
npm install
npm run dev
```

개발 서버가 시작되면 터미널에 표시된 로컬 주소를 브라우저에서 엽니다. 다른 섹션도 해당 폴더에서 같은 명령으로 실행할 수 있습니다.

폴더명에 공백이 있는 경우 따옴표로 감쌉니다. 다음 명령은 저장소 루트 기준입니다.

```bash
cd "sec09-practice Project-project-management"
npm install
npm run dev
```

### 3. 백엔드가 필요한 프로젝트

**섹션 15·18·19는 프런트엔드와 백엔드를 각각 실행해야 합니다.** 두 터미널을 사용하며, 아래 경로는 모두 저장소 루트 기준입니다.

섹션 15 실행 예시:

```bash
# 터미널 1: 백엔드
cd sec15-http/backend
npm install
node app.js 아니면 npm start
```

```bash
# 터미널 2: 프런트엔드
cd sec15-http
npm install
npm run dev
```

다른 프로젝트의 백엔드는 아래 명령을 사용합니다. 각 `backend` 폴더에서 먼저 `npm install`을 실행합니다.

| 프로젝트       | 백엔드 실행 위치                   | 실행 명령     |
| -------------- | ---------------------------------- | ------------- |
| HTTP 장소 선택 | `sec15-http/backend`               | `node app.js` |
| 의견 게시판    | `sec18-react-form-action/backend`  | `npm start`   |
| 음식 주문      | `sec19-project-food-order/backend` | `npm start`   |

세 백엔드 모두 `http://localhost:3000`을 사용하므로 한 번에 하나씩 실행합니다. 데이터와 정적 파일 경로가 실행 위치를 기준으로 지정되어 있어 **반드시 해당 `backend` 폴더에서 서버를 시작해야 합니다.**

## 공통 실행 명령

각 섹션의 프런트엔드 폴더에서 실행합니다.

| 명령              | 설명                          |
| ----------------- | ----------------------------- |
| `npm install`     | 해당 프로젝트의 의존성 설치   |
| `npm run dev`     | 개발 서버 실행                |
| `npm run build`   | 배포용 파일을 `dist/`에 생성  |
| `npm run preview` | 빌드 결과를 로컬에서 미리보기 |
| `npm run lint`    | ESLint 검사 스크립트 실행     |

빌드 미리보기는 `npm run build` 후에 실행합니다. API를 사용하는 프로젝트는 미리보기 중에도 백엔드를 켜 두어야 합니다.

현재 파일 구성에는 ESLint 설정 파일이 없어, `lint` 스크립트를 사용하려면 설정을 추가해야 합니다.

## 실습 참고

- **위치 정보:** 섹션 11·15의 장소 정렬은 브라우저 위치 정보를 사용합니다. 거리순 목록을 확인하려면 위치 접근을 허용합니다.
- **폼 예제:** 섹션 17에는 여러 폼 구현이 있으며, 현재 `App.jsx`는 `SignupAction.jsx`를 표시합니다.
- **실행 환경:** 프로젝트별 Node.js 버전은 별도로 고정되어 있지 않습니다. 의존성 설치 시 표시되는 Node.js 버전 요구사항을 확인합니다.

## 섹션별 상세 문서

- [Context API와 Reducer를 활용한 장바구니](./sec10-prop-drillingReducer/README.md)
- [React 퀴즈 앱](./sec12-practice%20Project-quizApp/README.md)
- [HTTP 요청을 활용한 PlacePicker](./sec15-http/README.md)
- [React 폼 처리](./sec17-react-form/README.md)
- [React 19 폼 Action 의견 게시판](./sec18-react-form-action/README.md)
- [미니 프로젝트: 음식 주문 앱](./sec19-project-food-order/README.md)
- [리덕스 기초](./sec20-redux/README.md)
- [리덕스 고급](./sec21-redux-advanced/README.md)
- [라우터 고급](./sec22-router-advanced/README.md)

일부 상세 문서에는 개별 저장소 기준 경로가 포함되어 있습니다. 이 통합 저장소에서 실행할 때는 위의 섹션별 폴더 경로를 기준으로 진행합니다.
