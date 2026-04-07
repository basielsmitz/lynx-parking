import { createFileRoute, redirect } from "@tanstack/react-router";
import { store } from "@/store/store";

export const Route = createFileRoute("/")({
	beforeLoad: () => {
		const hasAccount = !!store.getState().account.licensePlate;
		if (hasAccount)
			throw redirect({
				to: "/parking",
			});
		throw redirect({
			to: "/account",
		});
	},
	component: Index,
});

function Index() {
	return null;
}
