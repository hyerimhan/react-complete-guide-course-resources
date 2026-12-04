# React Router Advanced — 이벤트 관리 프로젝트

React 완벽 가이드 Section 22의 심화 라우팅 학습 프로젝트입니다. 이벤트 목록·상세 조회와 생성·수정·삭제 흐름을 통해 React Router의 데이터 로딩, 폼 제출, 에러 처리, 비동기 UI를 학습합니다.

React 프런트엔드와 Express 기반의 학습용 REST API로 구성되며, 데이터는 외부 데이터베이스 대신 `backend/events.json`에 저장됩니다.

> 이 문서는 `feature/sec22` 브랜치의 `sec22-2-router-advanced` 소스를 기준으로 작성했습니다. 현재 코드에는 실행 전 확인할 항목이 있습니다. 아래 **현재 코드의 확인 사항**을 참고하세요.

## 기술 스택

| 영역        | 사용 기술                                |
| ----------- | ---------------------------------------- |
| UI          | React `^18.2.0`, React DOM `^18.2.0`     |
| 라우팅      | React Router의 Data Router API           |
| 개발·빌드   | Create React App (`react-scripts` 5.0.1) |
| 스타일      | CSS Modules                              |
| 서버        | Node.js, Express `^4.18.1`, body-parser  |
| 데이터 저장 | JSON 파일, UUID 기반 이벤트 ID           |

React Router는 소스에서 사용하지만 현재 `frontend/package.json`의 의존성에는 등록되어 있지 않습니다.

## 주요 기능

- 이벤트 목록과 상세 정보 조회
- 제목, 이미지 URL, 날짜, 설명을 입력하는 이벤트 생성·수정 폼
- 사용자 확인 후 이벤트 삭제
- 서버의 입력값 검증 결과 표시 및 제출 중 버튼 비활성화
- 중첩 라우트와 공통 레이아웃 구성
- `Suspense`와 `Await`를 이용한 비동기 데이터 로딩 UI
- 공통 에러 페이지
- 페이지 이동 없이 제출하는 뉴스레터 폼 예제

뉴스레터는 학습용 예제입니다. 실제 구독 저장이나 이메일 발송은 구현되어 있지 않으며, action에서 이메일을 콘솔에 출력하고 성공 메시지를 반환합니다.

## 실행 방법

프로젝트 루트(sec22-router, sec22-2-router-advanced)에서 다른 터미널을 열고 실행합니다.

```bash
# 택 1
cd sec22-router
cd sec22-2-router-advanced

npm i
npm start
```

### 2. 백엔드 실행

```bash
cd backend
npm install
npm start
```

API 서버는 `http://localhost:8080`에서 실행됩니다. 데이터 파일을 상대 경로로 읽으므로 `backend` 폴더에서 실행하세요.

## 폴더 구조

```text
sec22-2-router-advanced/
├── backend/
│   ├── app.js                 # Express 설정 및 8080 포트 실행
│   ├── data/event.js          # JSON 파일 읽기·쓰기와 CRUD
│   ├── routes/events.js       # 이벤트 API 및 입력 검증
│   ├── util/                 # 에러·검증 유틸리티
│   ├── events.json            # 이벤트 데이터
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js             # 라우트, loader, action 연결
│   │   ├── Pages/             # 페이지 및 레이아웃
│   │   ├── components/        # 목록·상세·폼·내비게이션
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── how-to-use.txt
```

## 라우트 구성

| 경로                    | 페이지      | 데이터 처리                                  |
| ----------------------- | ----------- | -------------------------------------------- |
| `/`                     | 홈          | 소개 화면                                    |
| `/events`               | 이벤트 목록 | 목록 loader                                  |
| `/events/new`           | 이벤트 생성 | 공통 폼 action으로 POST                      |
| `/events/:eventId`      | 이벤트 상세 | 상세 loader, 삭제 action                     |
| `/events/:eventId/edit` | 이벤트 수정 | 상위 loader 데이터, 공통 폼 action으로 PATCH |
| `/newsletter`           | 뉴스레터    | 구독 예제 action                             |

`RootLayout` 아래에서 전체 페이지를 렌더링하고, 이벤트 관련 페이지에는 `EventsRootLayout`을 적용합니다. `:eventId` 라우트에는 `event-detail` ID를 지정해 상세 페이지와 수정 페이지에서 `useRouteLoaderData('event-detail')`로 데이터를 공유합니다.

## 핵심 학습 내용

### loader로 데이터 읽기

라우트에 연결한 loader에서 API 요청을 시작하고 `useLoaderData` 또는 `useRouteLoaderData`로 결과를 사용합니다. 목록 loader는 `{ events: loadEvents() }`처럼 Promise를 반환하고, 화면에서는 `Suspense`와 `Await`로 로딩 상태와 완료 화면을 나눕니다.

상세 loader는 단일 이벤트와 전체 이벤트 목록 요청을 시작합니다. 상세 화면에서는 각각을 별도의 `Suspense` 영역에서 처리합니다.

### Form과 action으로 데이터 변경하기

`EventForm`은 생성·수정 화면에서 공유합니다. 제출된 값은 action의 `request.formData()`로 읽고, 요청 메서드에 따라 POST 또는 PATCH 요청을 보냅니다. 저장 성공 후에는 `redirect('/events')`로 목록으로 이동합니다.

삭제는 `useSubmit`으로 DELETE 제출을 발생시키고, 상세 라우트의 action에서 API를 호출합니다.

### 검증·제출 상태·에러 처리

- `useActionData`: 서버의 422 검증 응답을 폼에 표시
- `useNavigation`: 제출 중 `Submitting...` 표시 및 버튼 비활성화
- `errorElement`, `useRouteError`: 라우트 에러 화면 구성
- `useFetcher`: 현재 페이지를 이동하지 않고 뉴스레터 action 호출

## 백엔드 API

기본 주소: `http://localhost:8080`

| 메서드 | 경로          | 설명                                       |
| ------ | ------------- | ------------------------------------------ |
| GET    | `/events`     | 전체 이벤트 조회, `{ events: [...] }` 반환 |
| GET    | `/events/:id` | 단일 이벤트 조회, `{ event: {...} }` 반환  |
| POST   | `/events`     | 이벤트 생성                                |
| PATCH  | `/events/:id` | 이벤트 수정                                |
| DELETE | `/events/:id` | 이벤트 삭제                                |

생성·수정 요청의 JSON 본문 예시:

```json
{
  "title": "React Study Meetup",
  "image": "https://example.com/event.jpg",
  "date": "2026-12-20",
  "description": "React Router의 데이터 처리 흐름을 함께 학습합니다."
}
```

서버는 제목, 설명, 날짜, 이미지 URL을 검증하며, 검증 실패 시 상태 코드 `422`와 필드별 `errors`를 반환합니다. 새 이벤트의 ID는 서버에서 생성합니다.

## 참고

- [프로젝트 소스](https://github.com/hyerimhan/react-complete-guide-course-resources/tree/feature/sec22/sec22-2-router-advanced)
- 실행·빌드 검증 없이 소스와 패키지 설정을 검토해 작성한 문서입니다.
