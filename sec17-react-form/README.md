# React Forms

React에서 로그인·회원가입 폼의 입력값을 수집하고 검증하는 여러 방식을 비교하는 예제 프로젝트입니다. `useRef`, 커스텀 훅을 이용한 제어 입력, `FormData`, React 19의 `useActionState`를 사용하는 구현이 포함되어 있습니다.

현재 기본 화면은 `src/components/SignupAction.jsx`의 회원가입 폼입니다. 서버 요청, 계정 생성, 인증 및 데이터 저장 기능은 구현되어 있지 않습니다.

## 기술 구성

| 항목                | package.json 기준    |
| ------------------- | -------------------- |
| React / React DOM   | `^19.0.0`            |
| Vite                | `^4.4.5`             |
| Vite React 플러그인 | `^4.0.3`             |
| ESLint              | `^8.45.0`            |
| 언어 / 스타일       | JavaScript(JSX), CSS |

`package-lock.json`이 포함되어 있습니다. 이 프로젝트는 `private: true`로 설정된 앱이며, 배포용 폼 라이브러리가 아닙니다.

## 시작하기

Node.js와 npm이 필요합니다. 저장소에는 Node.js 버전을 고정하는 설정이나 루트 `engines` 필드가 없습니다. 잠금 파일에 기록된 Vite 4.5.14의 Node.js 요구 범위는 `^14.18.0 || >=16.0.0`입니다. 이는 의존성의 선언값이며, 프로젝트 전체의 실행 검증 범위를 뜻하지 않습니다.

```bash
git clone https://github.com/hyerimhan/react-form.git
cd react-form
npm install
npm run dev
```

개발 서버가 터미널에 출력하는 로컬 주소로 접속합니다. 별도의 환경 변수나 백엔드 설정은 소스에 정의되어 있지 않습니다.

### 명령어

| 명령어            | 설명                                                                      |
| ----------------- | ------------------------------------------------------------------------- |
| `npm run dev`     | Vite 개발 서버 실행                                                       |
| `npm run build`   | 프로덕션 빌드 생성 (`dist/`)                                              |
| `npm run preview` | 빌드 결과 로컬 미리보기. 먼저 빌드를 실행해야 합니다.                     |
| `npm run lint`    | JavaScript 및 JSX 파일에 ESLint 실행. 현재 설정 파일이 누락되어 있습니다. |

테스트 실행 스크립트는 등록되어 있지 않습니다.

## 폼 예제

| 파일                              | 처리 방식                          | 구현 내용                                                                       |
| --------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------- |
| `src/components/SignupAction.jsx` | `useActionState` + `<form action>` | 기본 화면. 제출값 검증, 오류 목록 표시, 오류 시 입력값을 반환하여 기본값에 반영 |
| `src/components/Signup.jsx`       | `onSubmit` + `FormData`            | HTML 입력 제약과 비밀번호 일치 검사. 검사 통과 시 데이터를 콘솔에 출력          |
| `src/components/StateLogin.jsx`   | `useInput` + 제어 입력             | 이메일과 비밀번호 입력 관리, 포커스가 벗어났을 때 오류 표시                     |
| `src/components/Login.jsx`        | `useRef`                           | 제출 시 입력값을 읽고 이메일에 `@`가 포함되는지 검사                            |

### 다른 예제로 전환하기

화면 전환 메뉴나 라우팅은 없습니다. `src/App.jsx`의 import와 렌더링할 컴포넌트를 변경합니다. 예를 들어 커스텀 훅을 사용하는 로그인 폼은 다음과 같이 표시할 수 있습니다.

```jsx
import Header from "./components/Header.jsx";
import Login from "./components/StateLogin.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <Login />
      </main>
    </>
  );
}

export default App;
```

다른 회원가입 예제는 `./components/Signup.jsx`, ref 기반 로그인 예제는 `./components/Login.jsx`를 import하여 렌더링하면 됩니다. 폼마다 같은 입력 ID를 사용하므로 한 번에 하나의 예제를 표시하는 방식으로 확인합니다.

## 기본 회원가입 폼의 동작

이메일, 비밀번호와 확인값, 이름과 성, 역할, 유입 경로, 약관 동의를 입력받습니다. 역할은 Student, Teacher, Employee, Founder, Other 중에서 선택하며, 유입 경로는 여러 항목을 선택할 수 있습니다.

1. `signupAction`이 `FormData`에서 입력값을 읽습니다. 유입 경로는 `getAll("acquisition")`으로 수집합니다.
2. 이메일의 `@` 포함 여부, 비밀번호의 공백 여부와 6자 이상 여부, 이름과 성, 역할, 약관 동의, 유입 경로 선택 여부를 검사합니다.
3. 오류가 있으면 `{ errors, enteredValues }`를 반환합니다. 화면은 오류 목록을 표시하고 `defaultValue`와 `defaultChecked`에 반환값을 사용합니다.
4. 오류가 없으면 `{ errors: null }`을 반환합니다. 별도의 성공 메시지나 서버 전송은 없습니다.

**현재 비밀번호 확인 조건에는 오류가 있습니다.** `isEqualsToOtherValue(password, confirmPassword)`가 참일 때 `Passwords do not match.`를 추가하므로, 두 값이 같으면 오류가 발생하고 서로 다르면 이 검사를 통과합니다. 정상적인 회원가입 검증 예제로 사용하려면 해당 조건을 부정하도록 수정해야 합니다.

## 공통 입력과 검증 함수

### `useInput(defaultValue, validationFn)`

`src/hooks/useInput.js`는 입력값과 편집 상태를 관리하고 다음 값을 반환합니다.

| 반환값              | 의미                                                           |
| ------------------- | -------------------------------------------------------------- |
| `value`             | 현재 입력값                                                    |
| `handleInputChange` | `event.target.value`를 저장하고 편집 상태를 초기화             |
| `handleInputBlur`   | 입력에서 포커스가 벗어났음을 기록                              |
| `hasError`          | 포커스가 벗어난 상태이고 검증 함수를 통과하지 못했을 때 `true` |

`hasError`는 오류 표시 시점까지 반영한 값입니다. 순수한 유효성 검사 결과가 아니므로, 제출 가능 여부를 이것만으로 판단하면 아직 포커스가 벗어나지 않은 잘못된 입력을 놓칠 수 있습니다. 현재 `StateLogin.jsx`의 제출 핸들러는 이 값을 사용합니다.

`src/components/Input.jsx`는 `label`, `id`, `error`를 받아 라벨·입력·오류 메시지를 표시하고, 나머지 props를 `<input>`에 전달합니다.

### 검증 유틸리티

`src/util/validation.js`에 정의된 함수입니다.

| 함수                                      | 실제 검사 내용                                    |
| ----------------------------------------- | ------------------------------------------------- |
| `isEmail(value)`                          | 문자열에 `@`가 포함되어 있는지 확인               |
| `isNotEmpty(value)`                       | 앞뒤 공백을 제거한 문자열이 비어 있지 않은지 확인 |
| `hasMinLength(value, minLength)`          | 문자열 길이가 지정한 값 이상인지 확인             |
| `isEqualsToOtherValue(value, otherValue)` | 두 값이 `===`로 일치하는지 확인                   |

이메일 함수는 완전한 이메일 형식을 검사하지 않습니다. 문자열 메서드를 호출하는 함수에는 문자열을 전달해야 합니다.

## 디렉터리 구조

```text
react-form/
├── public/logo.jpg
├── src/
│   ├── assets/logo.jpg
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Input.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── SignupAction.jsx
│   │   └── StateLogin.jsx
│   ├── hooks/useInput.js
│   ├── util/validation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 현재 구현의 참고 사항

- `Login.jsx`와 `StateLogin.jsx`의 Reset 버튼은 `type="reset"`이나 초기화 핸들러가 없어 폼 제출 버튼으로 동작합니다.
- `Signup.jsx`는 비밀번호 불일치 상태를 다시 `false`로 바꾸지 않으므로, 수정 후에도 오류 메시지가 남을 수 있습니다. 제출 데이터에는 비밀번호도 포함되어 콘솔에 출력됩니다.
- `SignupAction.jsx`는 `useActionState`의 `pending` 값을 받지만 버튼 비활성화나 진행 상태 표시에 사용하지 않습니다. Reset 버튼도 React의 오류 상태를 명시적으로 초기화하지 않습니다.
- `npm run lint` 스크립트는 있지만 추적된 파일에 ESLint 설정이 없습니다. 린트 실행을 위해 설정을 추가해야 합니다.
- 저장소에 별도의 라이선스 파일은 없습니다.
