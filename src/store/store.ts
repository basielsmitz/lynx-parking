import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { parkingApi } from "./api/parkingApi";
import accountReducer from "./slices/accountSlice";

const rootReducer = combineReducers({
	account: accountReducer,
	[parkingApi.reducerPath]: parkingApi.reducer,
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
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(parkingApi.middleware),
});

setupListeners(store.dispatch);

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
