import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./auth";
import counterReducer from "./counter";

// Redux toolkit의 복수의 slice를 관리할 때는 configureStore를 사용한다.
// 하지만 지금은 한 개의 slice만 관리하기 때문에 createStore 사용도 가능하고, configureStore에 reducer: counterSlice.reducer로 관리할 수 있다.
const store = configureStore({
  reducer: { counter: counterReducer, auth: authReducer },
});

export default store;
