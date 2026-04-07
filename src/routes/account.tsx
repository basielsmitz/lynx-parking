import { createFileRoute } from "@tanstack/react-router";
import Account from "@/Pages/Account";

export const Route = createFileRoute("/account")({
	component: Account,
});
