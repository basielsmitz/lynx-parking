import { combineReducers, configureStore } from "@reduxjs/toolkit";
import accountReducer from "./slices/accountSlice";

const rootReducer = combineReducers({
	account: accountReducer,
});

export const store = configureStore({
	reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
