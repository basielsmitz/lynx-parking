import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	beforeLoad: () => {
		const hasAccount = true;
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
