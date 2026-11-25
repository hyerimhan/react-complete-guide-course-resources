# Food Order App

React와 Express로 구현한 음식 주문 웹 애플리케이션입니다. 메뉴를 확인하고 장바구니에 담은 뒤 배송 정보를 입력해 주문할 수 있습니다.

## 주요 기능

- 서버에서 메뉴 데이터를 불러와 음식 목록 표시
- 장바구니에 메뉴 추가 및 수량 조절
- 장바구니 항목과 총 주문 금액 확인
- 주문자 이름, 이메일, 주소 입력 및 유효성 검사
- 주문 제출 후 성공 또는 오류 상태 표시
- React Context를 이용한 장바구니와 사용자 진행 상태 관리
- 폼 액션을 사용한 제출 및 폼 상태 관리

## 기술 스택

- **Frontend:** React 19, Vite
- **Backend:** Node.js, Express 4
- **기타:** body-parser, JavaScript, CSS

## 실행 방법

Node.js와 npm이 설치되어 있어야 합니다. 프런트엔드와 백엔드를 각각 별도의 터미널에서 실행합니다.

### 1. 백엔드 실행

프로젝트 폴더에서 다음 명령어를 실행합니다.

```bash
cd backend
npm install
npm start
```

백엔드 서버는 http://localhost:3000에서 실행됩니다.

### 2. 프런트엔드 실행

프로젝트 루트(sec19-project-food-order)에서 다른 터미널을 열고 실행합니다.

```bash
npm install
npm run dev
```

터미널에 표시되는 주소(기본값: http://localhost:5173)로 접속합니다.

## API

| Method | Endpoint | 설명                                     |
| ------ | -------- | ---------------------------------------- |
| GET    | /meals   | 메뉴 목록을 반환합니다.                  |
| POST   | /orders  | 주문 정보를 검증한 뒤 주문을 저장합니다. |

주문 요청은 order 객체 안에 메뉴 항목과 고객 정보를 포함합니다. 고객 정보에는 이메일, 이름, 도로명 주소, 우편번호, 도시가 필요합니다. 백엔드는 주문 데이터를 backend/data/orders.json에 저장합니다.

## 프로젝트 구조

```text
sec19-project-food-order/
├── backend/
│   ├── data/                 # 메뉴 및 주문 데이터
│   ├── public/images/        # 백엔드에서 제공하는 이미지
│   └── app.js                # Express API 서버
├── public/                   # 프런트엔드 정적 파일
└── src/
    ├── components/           # 화면 및 UI 컴포넌트
    ├── hooks/                # 커스텀 훅
    ├── store/                # Context 기반 상태 관리
    ├── util/                 # 공통 유틸리티
    └── App.jsx
```

## 참고

이 프로젝트는 학습용 예제입니다. 주문 데이터는 JSON 파일에 저장되며, 실제 서비스 환경을 위한 데이터베이스나 보안 설정은 포함되어 있지 않습니다.
