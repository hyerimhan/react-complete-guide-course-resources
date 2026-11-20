# Elegant Context — React 장바구니

React의 **Context API**와 **useReducer**를 활용해 장바구니 상태를 관리하는 학습용 쇼핑몰 프로젝트입니다. 여러 컴포넌트에서 사용하는 상태와 변경 함수를 Context로 공유하고, 상품 추가와 수량 변경 로직을 Reducer에 모아 관리합니다.

## 주요 기능

- 6개의 의류 상품 목록과 이미지, 가격, 설명 표시
- 상품을 장바구니에 추가하고, 동일한 상품을 다시 추가하면 수량 증가
- 장바구니 모달에서 상품 수량 증가 및 감소
- 수량이 0이 되면 장바구니에서 상품 제거
- 상품 가격과 수량을 기준으로 총 금액 계산
- 빈 장바구니 안내 및 헤더의 장바구니 상품 종류 수 표시

## 기술 스택

| 구분           | 기술                                                   |
| -------------- | ------------------------------------------------------ |
| UI             | React 19, React DOM 19                                 |
| 개발 및 빌드   | Vite 4                                                 |
| 언어 및 스타일 | JavaScript (JSX), CSS                                  |
| 상태 관리      | Context API, useContext, useReducer                    |
| 모달           | HTML dialog, createPortal, useRef, useImperativeHandle |

## 실행 방법

Node.js와 npm이 설치된 환경에서 프로젝트 폴더로 이동한 뒤 실행합니다.

```bash
npm install
npm run dev
```

터미널에 표시되는 로컬 주소를 브라우저에서 열어 확인합니다.

프로덕션 빌드와 빌드 결과 미리보기는 다음 명령으로 실행합니다.

```bash
npm run build
npm run preview
```

## 프로젝트 구조

```text
public/                         # 로고 등 정적 파일
src/
├── assets/                     # 상품 이미지
├── components/
│   ├── Header.jsx              # 헤더 및 장바구니 열기
│   ├── Shop.jsx                # 상품 목록 레이아웃
│   ├── Product.jsx             # 상품 정보 및 추가 버튼
│   ├── CartModal.jsx           # Portal 기반 장바구니 모달
│   └── Cart.jsx                # 장바구니 목록, 수량 조절, 합계
├── store/
│   └── shopping-cart-context.jsx # Context, Reducer, Provider
├── App.jsx                     # Provider 및 화면 구성
├── dummy-products.js           # 샘플 상품 데이터
├── index.css                   # 스타일
└── main.jsx                    # 앱 진입점
```

## 학습 포인트

### Context API로 상태 공유

`CartContextProvider`가 앱을 감싸고 장바구니 데이터와 변경 함수를 제공합니다. `Header`, `Product`, `Cart`는 `useContext`로 필요한 값을 직접 가져옵니다. 이를 통해 중간 컴포넌트를 거쳐 장바구니 관련 props를 전달하는 Prop Drilling을 줄입니다.

### useReducer로 상태 변경 로직 관리

사용자의 동작을 액션으로 전달하고, `shoppingCartReducer`에서 다음 상태를 계산합니다.

| 액션          | 역할                                           |
| ------------- | ---------------------------------------------- |
| `ADD_ITEM`    | 새 상품을 추가하거나 기존 상품의 수량을 1 증가 |
| `UPDATE_ITEM` | 수량을 변경하고, 수량이 0 이하이면 상품 제거   |

배열과 상품 객체를 복사하여 기존 상태를 직접 변경하지 않고 새 상태를 반환합니다.

### 컴포넌트 합성과 모달 제어

- `Shop`은 `children`으로 상품 목록을 받아 레이아웃과 상품 구성을 분리합니다.
- `CartModal`은 `createPortal`로 별도의 DOM 영역에 렌더링합니다.
- `forwardRef`와 `useImperativeHandle`로 `open()` 메서드를 제공하고, 헤더에서 모달을 엽니다.
- HTML `dialog`와 `method="dialog"` 폼으로 모달 표시와 닫기를 처리합니다.

## 구현 범위

- 상품 데이터는 로컬 샘플 데이터를 사용합니다.
- 장바구니는 메모리에서 관리하므로 페이지를 새로고침하면 초기화됩니다.
- 헤더의 `Cart` 숫자는 총 수량이 아닌 **서로 다른 상품의 종류 수**입니다.
- `Checkout` 버튼은 표시되지만 실제 주문 또는 결제 기능은 구현되어 있지 않습니다.

## 학습 배경

React Complete Guide 강의 리소스를 바탕으로 Context API, Prop Drilling, Reducer를 학습하는 프로젝트입니다.
