import { combineReducers, configureStore } from "@reduxjs/toolkit";
import accountReducer from "./slices/accountSlice";

const rootReducer = combineReducers({
	account: accountReducer,
});

const getAccountFromLocalStorage = () => {
	try {
		const localState = localStorage.getItem("account");
		return localState ? JSON.parse(localState) : undefined;
	} catch {
		return undefined;
	}
};
const preloadedState = {
	account: getAccountFromLocalStorage(),
};

export const store = configureStore({
	reducer: rootReducer,
	preloadedState,
});

store.subscribe(() => {
	try {
		const state = store.getState().account;
		if (state) localStorage.setItem("account", JSON.stringify(state));
	} catch (e) {
		console.error(e);
	}
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
