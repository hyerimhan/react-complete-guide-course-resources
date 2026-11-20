# PlacePicker — React HTTP 요청 학습

방문하고 싶은 장소를 선택하고 관리하는 React 학습 프로젝트입니다. Express 서버에서 장소 데이터를 불러오고, 사용자가 선택한 장소 목록을 HTTP 요청으로 저장합니다.

## 주요 기능

- **장소 조회**: 서버에서 전체 장소와 저장된 선택 목록을 불러옵니다.
- **거리순 정렬**: 브라우저에서 현재 위치를 받아 가까운 장소부터 표시합니다.
- **장소 추가 및 삭제**: 선택한 장소 목록을 서버의 JSON 파일에 저장합니다.
- **낙관적 업데이트**: 화면을 먼저 변경하고, 저장에 실패하면 이전 목록으로 되돌립니다.
- **상태별 화면**: 데이터 로딩, 빈 목록, 요청 오류에 맞는 UI를 표시합니다.
- **삭제 확인 모달**: 선택한 장소를 클릭하면 모달과 진행 표시줄이 나타납니다. `Yes`를 누르거나 **3초가 지나면 삭제**하며, `No` 또는 모달 닫기로 취소할 수 있습니다.

## 기술 스택

| 구분        | 사용 기술                       |
| ----------- | ------------------------------- |
| 프런트엔드  | React 19, JavaScript, Vite 4    |
| 서버        | Node.js, Express 4, body-parser |
| 데이터 통신 | Fetch API, JSON                 |
| 위치 정보   | 브라우저 Geolocation API        |
| 데이터 저장 | 서버 로컬 JSON 파일             |

## 실행 방법

Node.js와 npm이 설치된 환경에서 실행합니다. 프런트엔드와 백엔드는 **별도의 터미널 두 개**에서 실행해야 합니다.

### 1. 백엔드 실행

프로젝트 루트에서 실행합니다.

```bash
cd backend
npm install
node app.js
```

백엔드 주소는 `http://localhost:3000`입니다. 데이터와 이미지 경로가 실행 디렉터리를 기준으로 지정되어 있으므로 반드시 `backend` 폴더에서 서버를 실행합니다.

### 2. 프런트엔드 실행

새 터미널을 열고 프로젝트 루트에서 실행합니다.

```bash
npm install
npm run dev
```

터미널에 표시되는 Vite 개발 서버 주소로 접속한 뒤, 브라우저의 **위치 정보 접근을 허용**합니다.

### 3. 빌드 및 미리 보기

프로젝트 루트에서 실행합니다.

```bash
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. 미리 보기에서도 API 요청과 이미지 로딩을 위해 백엔드가 실행 중이어야 합니다.

## 프로젝트 구조

```text
sec15-http/
├── backend/
│   ├── app.js                    # API, 정적 이미지 제공, CORS 설정
│   ├── data/
│   │   ├── places.json           # 전체 장소 데이터
│   │   └── user-places.json      # 선택한 장소 목록
│   ├── images/                  # 장소 이미지
│   └── package.json
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AvailablePlaces.jsx   # 장소 조회 및 거리순 정렬
│   │   ├── DeleteConfirmation.jsx # 삭제 확인과 타이머
│   │   ├── ErrorPage.jsx         # 오류 메시지
│   │   ├── Modal.jsx             # dialog와 Portal 기반 모달
│   │   ├── Places.jsx            # 장소 목록과 로딩/빈 상태 UI
│   │   └── ProgressBar.jsx       # 삭제까지 남은 시간 표시
│   ├── hooks/useFetch.js         # 공통 데이터 조회 훅
│   ├── App.jsx                   # 선택 목록 및 추가/삭제 처리
│   ├── http.js                   # HTTP 요청 함수
│   ├── loc.js                    # 거리 계산 및 정렬
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## API

기본 주소: `http://localhost:3000`

| 메서드 | 경로           | 설명                       | 응답                                    |
| ------ | -------------- | -------------------------- | --------------------------------------- |
| GET    | `/places`      | 전체 장소 조회             | `{ "places": [...] }`                   |
| GET    | `/user-places` | 선택한 장소 조회           | `{ "places": [...] }`                   |
| PUT    | `/user-places` | 선택한 장소 목록 전체 교체 | `{ "message": "User places updated!" }` |

`PUT` 요청은 `Content-Type: application/json` 헤더와 `{ "places": [...] }` 형식의 본문을 전송합니다. 배열에는 선택한 장소 객체가 들어가며, 빈 배열을 전송하면 저장 목록이 비워집니다. 이미지는 `/<이미지 파일명>` 경로에서 제공합니다.

## 핵심 학습 내용

### HTTP 요청과 오류 처리

`src/http.js`에서 조회 및 저장 요청을 분리합니다. `fetch()` 결과를 JSON으로 변환하고, `response.ok`를 확인하여 HTTP 오류를 예외로 전달합니다. 호출부에서는 `try/catch`로 오류를 받아 화면에 표시합니다.

### 커스텀 훅으로 조회 로직 재사용

`useFetch(fetchFn, initialValue)`는 `useEffect`에서 비동기 조회 함수를 실행하고 `isFetching`, `error`, `fetchedData`, `setFetchedData`를 반환합니다. 선택 목록 조회와 거리순 장소 조회가 같은 훅을 사용합니다. Effect는 `fetchFn`에 의존하므로 전달하는 함수의 참조를 안정적으로 유지하는 것이 중요합니다.

### 낙관적 업데이트와 롤백

장소 추가 및 삭제 시 React 상태를 먼저 갱신한 뒤 `PUT` 요청을 보냅니다. 요청이 실패하면 변경 전 목록을 복구하고 오류 모달을 표시합니다. 서버 응답을 기다리지 않고 UI에 변경을 반영하는 흐름을 학습합니다.

### 위치 정보와 비동기 흐름

`AvailablePlaces.jsx`는 장소 조회 후 위치 정보 콜백을 Promise로 감싸고, `loc.js`에서 현재 위치와 각 장소 사이의 거리를 계산해 정렬합니다.

### Effect 정리와 콜백 참조

삭제 확인 컴포넌트와 진행 표시줄은 Effect의 정리 함수에서 타이머를 해제합니다. `App.jsx`의 삭제 함수는 `useCallback`으로 감싸며, 의존성이 바뀌면 새 함수가 만들어집니다. 모달은 `createPortal`과 HTML `dialog`를 사용합니다.

## 현재 구현의 참고 사항

- 위치 정보 요청에 실패 콜백과 제한 시간이 없어, 권한을 거부하거나 위치를 얻지 못하면 로딩 상태가 계속될 수 있습니다.
- 장소 중복 선택 시 화면 상태에서는 중복을 막지만, 서버로 보내는 배열에는 중복이 포함될 수 있습니다. 새로고침 후 중복 항목이 나타날 수 있는 개선 과제입니다.
- 연속적인 추가·삭제 요청의 순서를 제어하지 않아 빠르게 여러 번 조작하면 화면과 저장 데이터가 달라질 수 있습니다.
- API 및 이미지 주소는 `src/http.js`와 `src/components/Places.jsx`에 `http://localhost:3000`으로 고정되어 있습니다.
- 선택 목록은 `backend/data/user-places.json` 하나에 저장되며, 사용자별 인증이나 데이터 분리는 구현되어 있지 않습니다.
- 루트에 `lint` 스크립트는 있지만 ESLint 설정 파일은 포함되어 있지 않습니다. 백엔드의 `test` 스크립트는 실제 테스트가 아닌 기본 오류 메시지를 출력합니다.
