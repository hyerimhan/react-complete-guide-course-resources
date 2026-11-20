# React Form Action Demo — OpinionBoard

React 19의 폼 Action을 활용한 의견 게시판 예제입니다. 이름·제목·내용을 입력해 의견을 등록하고, 각 의견에 찬성 또는 반대 투표를 할 수 있습니다. React 프런트엔드와 Express API 서버를 별도로 실행하며, 의견과 투표 수는 백엔드의 JSON 파일에 저장합니다.

## 주요 기능

- 의견 목록 조회 및 새 의견 등록
- 입력값 검증과 오류 메시지 표시, 검증 실패 시 입력값 유지
- 등록 요청 중 제출 버튼 비활성화 및 `Submitting...` 표시
- 찬성·반대 투표와 `useOptimistic`을 이용한 투표 수의 즉시 화면 반영
- 투표 요청 중 해당 의견의 투표 버튼 비활성화
- `backend/db.json`을 통한 데이터 저장

## 기술 구성

아래 버전은 각 `package.json`에 선언된 범위입니다.

| 구분                | 라이브러리           | 버전      |
| ------------------- | -------------------- | --------- |
| UI                  | React / React DOM    | `^19.0.0` |
| 개발 서버·빌드      | Vite                 | `^5.2.0`  |
| React 빌드 플러그인 | @vitejs/plugin-react | `^4.2.1`  |
| API 서버            | Express              | `^4.19.2` |
| 정적 검사 도구      | ESLint               | `^8.57.0` |

JavaScript와 JSX로 구현되어 있으며, 스타일은 `src/index.css`에서 관리합니다. 루트와 `backend`에 각각 `package-lock.json`이 있습니다.

## 로컬 실행

### 1. 준비 및 설치

Node.js와 npm, Git이 필요합니다. 저장소는 Node.js 버전을 별도로 고정하지 않습니다. 잠금 파일에 포함된 Vite의 Node.js 요구 범위는 `^18.0.0 || >=20.0.0`입니다.

```bash
git clone https://github.com/hyerimhan/react-form-action-demo-app.git
cd react-form-action-demo-app
npm install
cd backend
npm install
```

### 2. 백엔드 실행

위 설치 명령에 이어 `backend` 폴더에서 실행합니다.

```bash
npm start
```

API 서버는 `http://localhost:3000`에서 실행됩니다. `db.json` 경로가 실행 위치 기준이므로, 직접 실행할 때도 반드시 `backend` 폴더에서 `node app.js`를 실행하세요.

### 3. 프런트엔드 실행

새 터미널을 열고 저장소 루트에서 실행합니다.

```bash
npm run dev
```

터미널에 표시되는 Vite의 로컬 주소로 접속합니다. 프런트엔드와 백엔드는 모두 실행 중이어야 합니다.

별도의 환경 변수 설정은 없습니다. 프런트엔드의 API 주소는 `src/store/opinions-context.jsx`에 `http://localhost:3000`으로, 백엔드 포트는 `backend/app.js`에 `3000`으로 지정되어 있습니다. 서버 주소나 포트를 바꾸려면 해당 코드를 함께 수정해야 합니다.

## 사용 방법

1. `Your Name`, `Title`, `Your Opinion`을 입력합니다.
2. `Submit`을 눌러 의견을 등록합니다. 등록한 의견은 목록 앞에 추가됩니다.
3. 의견의 위쪽 화살표를 누르면 투표 수가 1 증가하고, 아래쪽 화살표를 누르면 1 감소합니다.

프런트엔드의 입력 검증 규칙은 다음과 같습니다. 길이는 앞뒤 공백을 제거한 값을 기준으로 검사합니다.

| 입력 항목 | 조건                  |
| --------- | --------------------- |
| 이름      | 공백이 아닌 값 필수   |
| 제목      | 5자 이상              |
| 의견 내용 | 10자 이상, 300자 이하 |

화면 문구와 검증 오류 메시지는 영어로 표시됩니다. 등록 및 투표 API에는 처리 중 상태를 확인할 수 있도록 약 1초의 인위적인 지연이 들어 있습니다.

## React 19 활용

| API / 패턴                      | 사용 위치                       | 역할                                        |
| ------------------------------- | ------------------------------- | ------------------------------------------- |
| `useActionState`                | `NewOpinion.jsx`, `Opinion.jsx` | 등록·투표 Action 처리 및 상태 관리          |
| `<form action>`                 | `NewOpinion.jsx`                | 제출한 `FormData`를 등록 Action에 전달      |
| `<button formAction>`           | `Opinion.jsx`                   | 찬성·반대 버튼에 각각 Action 연결           |
| `useFormStatus`                 | `Submit.jsx`                    | 상위 폼의 제출 상태를 읽어 버튼 표시 변경   |
| `useOptimistic`                 | `Opinion.jsx`                   | 서버 응답을 기다리는 동안 임시 투표 수 표시 |
| `use(OpinionsContext)`          | 의견 관련 컴포넌트              | 공통 상태와 등록·투표 함수 읽기             |
| `<OpinionsContext value={...}>` | `opinions-context.jsx`          | Context 값 제공                             |

이 프로젝트의 Action은 브라우저에서 실행되는 비동기 함수이며, `fetch`로 Express API를 호출합니다.

## 실행 명령

### 저장소 루트

| 명령              | 설명                                    |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Vite 개발 서버 실행                     |
| `npm run build`   | 프런트엔드 프로덕션 빌드 생성 (`dist/`) |
| `npm run preview` | 빌드 결과 로컬 미리보기                 |
| `npm run lint`    | ESLint 검사 스크립트 실행               |

빌드 결과는 다음 순서로 확인합니다. 의견 조회·등록·투표를 사용하려면 백엔드도 별도로 실행해야 합니다.

```bash
npm run build
npm run preview
```

`lint` 스크립트와 ESLint 의존성은 있으나, 현재 저장소에는 ESLint 설정 파일이 없습니다. 린트를 사용하려면 설정을 추가해야 합니다. 테스트 스크립트는 정의되어 있지 않습니다.

### backend 폴더

| 명령        | 설명                          |
| ----------- | ----------------------------- |
| `npm start` | `node app.js`로 API 서버 실행 |

## API

기본 주소: `http://localhost:3000`

| 메서드 | 경로                     | 동작           | 성공 응답          |
| ------ | ------------------------ | -------------- | ------------------ |
| `GET`  | `/opinions`              | 의견 목록 조회 | `200`, 의견 배열   |
| `POST` | `/opinions`              | 의견 등록      | `201`, 생성된 의견 |
| `POST` | `/opinions/:id/upvote`   | 투표 수 1 증가 | `200`, 변경된 의견 |
| `POST` | `/opinions/:id/downvote` | 투표 수 1 감소 | `200`, 변경된 의견 |

등록 요청은 `Content-Type: application/json` 헤더와 다음 형태의 본문을 사용합니다.

```json
{
  "userName": "홍길동",
  "title": "React 19 학습 후기",
  "body": "폼 Action으로 제출 상태를 관리하는 방법을 배웠습니다."
}
```

저장된 의견은 `id`, `votes`, `userName`, `title`, `body` 필드를 가집니다. 새 의견의 `id`는 생성 시각의 밀리초 값이고, 초기 `votes`는 `0`입니다. 투표 요청에는 본문이 필요하지 않습니다.

등록 API는 필수 값이 없으면 `400`, 투표 API는 해당 의견이 없으면 `404`를 반환합니다. 저장 또는 투표 처리 오류에는 `500` 응답을 사용합니다. 단, 데이터 파일 읽기나 JSON 파싱에 실패하면 현재 구현은 빈 목록을 반환합니다.

## 폴더 구조

```text
react-form-action-demo-app/
├── backend/
│   ├── app.js                  # Express API 및 JSON 파일 입출력
│   ├── db.json                 # 의견·투표 데이터 (예제 데이터 포함)
│   ├── package.json
│   └── package-lock.json
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx          # 게시판 헤더
│   │   ├── NewOpinion.jsx      # 등록 폼 및 검증
│   │   ├── Opinion.jsx         # 개별 의견 및 투표
│   │   ├── Opinions.jsx        # 의견 목록
│   │   └── Submit.jsx          # 제출 상태를 표시하는 버튼
│   ├── store/
│   │   └── opinions-context.jsx # 공통 상태 및 API 요청
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 현재 구현의 범위

- 로그인, 사용자 인증, 의견 수정·삭제, 사용자별 중복 투표 제한은 구현되어 있지 않습니다. 투표 수는 음수가 될 수 있습니다.
- 제목·내용 길이와 공백 검증은 프런트엔드에서 수행합니다. 백엔드는 필수 값의 존재 여부만 검사합니다.
- 네트워크 실패나 서버 오류를 사용자에게 안내하는 전용 화면 처리는 구현되어 있지 않습니다.
- 데이터 저장소는 데이터베이스가 아닌 로컬 JSON 파일입니다. 동시 쓰기를 조정하는 별도 처리는 없습니다.
- `backend/db.json`은 Git 추적 파일이므로 앱에서 등록·투표하면 파일 변경 사항이 생깁니다.
