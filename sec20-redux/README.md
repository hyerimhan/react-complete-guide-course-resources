# Redux 기초 실습

카운터와 로그인 화면을 통해 Redux Toolkit으로 전역 상태를 구성하고 React 컴포넌트에서 상태를 조회·변경하는 흐름을 연습합니다.

## 주요 기능

- **카운터**: 1 증가, 5 증가, 1 감소
- **카운터 표시 전환**: 숫자만 숨기거나 표시하며, 숨긴 상태에서도 버튼으로 값을 변경할 수 있습니다.
- **로그인 상태 전환**: 로그인하면 프로필과 헤더 메뉴가 나타나고, 로그아웃하면 로그인 폼으로 돌아갑니다.
- **상태 분리**: 카운터와 인증 상태를 각각의 slice로 관리합니다.

로그인은 Redux 상태 전환을 보여 주는 예제입니다. 입력한 이메일과 비밀번호를 서버로 전송하거나 검증하지 않으며, 실제 사용자 인증 기능은 구현되어 있지 않습니다. 상태는 메모리에만 저장되므로 새로고침하면 초기화됩니다. `My Products`와 `My Sales`는 모두 `/`로 연결되는 예시 링크입니다.

## 실행 방법

프로젝트 루트(sec20-redux)에서 다른 터미널을 열고 실행합니다.

```bash
cd sec20-redux
npm install
npm start
```

터미널에 표시되는 주소(기본값: http://localhost:3000)로 접속합니다.

## 프로젝트 구조

```text
sec20-redux/
├── public/                     # HTML 템플릿 및 정적 파일
├── src/
│   ├── components/
│   │   ├── Auth.js              # 로그인 폼과 login 액션 dispatch
│   │   ├── Counter.js           # 카운터 조회 및 조작
│   │   ├── Header.js            # 인증 상태에 따른 메뉴와 로그아웃
│   │   ├── UserProfile.js       # 로그인 후 표시할 프로필
│   │   └── *.module.css        # 컴포넌트별 스타일
│   ├── store/
│   │   ├── auth.js              # 인증 slice
│   │   ├── counter.js           # 카운터 slice
│   │   └── index.js             # reducer를 결합한 store
│   ├── App.js                  # 인증 상태에 따른 조건부 렌더링
│   ├── index.js                # React 진입점과 Provider
│   └── index.css               # 공통 스타일
├── package.json
└── package-lock.json
```

## Redux 상태와 액션

초기 상태는 다음과 같습니다. 최상위 키는 `configureStore`의 `reducer` 설정을 따릅니다.

```js
{
  counter: {
    counter: 0,
    showCounter: true,
  },
  auth: {
    isAuthenticated: false,
  },
}
```

| Slice     | 액션 생성자        | 상태 변화                                      |
| --------- | ------------------ | ---------------------------------------------- |
| `counter` | `increment()`      | 카운터 +1                                      |
| `counter` | `decrement()`      | 카운터 -1                                      |
| `counter` | `increase(amount)` | `action.payload`만큼 증가. 화면에서는 5를 전달 |
| `counter` | `toggleCounter()`  | `showCounter` 반전                             |
| `auth`    | `login()`          | `isAuthenticated`를 `true`로 변경              |
| `auth`    | `logout()`         | `isAuthenticated`를 `false`로 변경             |

## 핵심 학습 내용

### 1. slice 생성과 store 구성

`createSlice`로 초기 상태와 reducer를 정의하면 액션 생성자도 함께 만들어집니다. `src/store/index.js`에서는 두 reducer를 하나의 store로 결합합니다.

```js
const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
  },
});
```

### 2. React에서 전역 상태 사용

`src/index.js`의 `<Provider store={store}>`가 하위 컴포넌트에 store를 제공합니다. 컴포넌트는 `useSelector`로 상태를 읽고 `useDispatch`로 액션을 전달합니다.

```js
const counter = useSelector((state) => state.counter.counter);
const dispatch = useDispatch();

dispatch(counterActions.increase(5));
```

버튼 클릭 → 액션 dispatch → 해당 slice의 reducer 실행 → 상태 갱신 → 선택한 값이 변경된 컴포넌트의 화면 갱신 순서로 동작합니다.

### 3. Immer를 활용한 불변성 유지

slice의 reducer에서는 `state.counter++`처럼 직접 수정하는 형태로 작성할 수 있습니다. Redux Toolkit이 사용하는 Immer가 draft에 대한 변경을 처리해 불변성을 유지하는 다음 상태를 생성합니다. 일반 Redux reducer에서 원본 상태를 직접 수정해도 된다는 의미는 아닙니다.

### 4. 기존 Redux 방식과 비교

`Counter.js`에는 클래스 컴포넌트와 `connect`, `counter.js`에는 직접 작성한 reducer와 `createStore` 예제가 주석으로 남아 있습니다. 현재 실행되는 코드는 함수 컴포넌트, React Redux Hooks, Redux Toolkit을 사용합니다.

## 동작 확인

1. 처음 접속하면 로그인 폼과 카운터 값 `0`이 보이는지 확인합니다.
2. `Increment` → `Increase by 5` → `Decrement`를 누르면 값이 `1` → `6` → `5`가 되는지 확인합니다.
3. `Toggle Counter`로 숫자를 숨긴 뒤 증가 버튼을 누르고 다시 표시하면 변경된 값이 유지되는지 확인합니다.
4. `Login`을 누르면 프로필과 헤더 메뉴가 나타나고, `Logout`을 누르면 로그인 폼으로 돌아오는지 확인합니다.
5. 새로고침하면 카운터와 인증 상태가 초기화되는지 확인합니다.
