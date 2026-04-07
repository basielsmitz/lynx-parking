import { createFileRoute, redirect } from "@tanstack/react-router";
import Parking from "@/Pages/Parking";

export const Route = createFileRoute("/parking")({
	beforeLoad: () => {
		const hasAccount = true;

		if (!hasAccount)
			throw redirect({
				to: "/account",
			});
	},
	component: Parking,
});
