import { createFileRoute, redirect } from "@tanstack/react-router";
import Parking from "@/Pages/Parking";
import { store } from "@/store/store";

export const Route = createFileRoute("/parking")({
	beforeLoad: () => {
		const hasAccount = !!store.getState().account.licensePlate;

		if (!hasAccount)
			throw redirect({
				to: "/account",
			});
	},
	component: Parking,
});
