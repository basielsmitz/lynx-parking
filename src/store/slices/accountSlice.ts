import { createSlice } from "@reduxjs/toolkit";

export type Account = {
	firstName: string | null;
	familyName: string | null;
	licensePlate: string | null;
	carMake: string | null;
	carModel: string | null;
};

const initialState: Account = {
	firstName: null,
	familyName: null,
	licensePlate: null,
	carMake: null,
	carModel: null,
};

const accountSlice = createSlice({
	name: "account",
	initialState,
	reducers: {
		updateAccountData(state, action) {
			return { ...state, ...action.payload };
		},
		clearAccountData() {
			return initialState;
		},
	},
});

export const { updateAccountData, clearAccountData } = accountSlice.actions;
export default accountSlice.reducer;
