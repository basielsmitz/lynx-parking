import { Button } from "@chakra-ui/react";
import {
	createRootRoute,
	Link,
	Outlet,
	useNavigate,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useDispatch, useSelector } from "react-redux";
import {
	type AccountType,
	clearAccountData,
} from "@/store/slices/accountSlice";

const RootLayout = () => {
	const hasAccount = useSelector(
		(state: { account: AccountType }) => !!state?.account?.licensePlate,
	);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	return (
		<>
			<div style={{ display: "flex", justifyContent: "space-between" }}>
				<Link to="/">Home</Link>
				<Link to="/account">Account</Link>
				{hasAccount && (
					<Button
						type="button"
						onClick={() => {
							dispatch(clearAccountData());
							navigate({ to: "/account" });
						}}
					>
						Logout
					</Button>
				)}
			</div>
			<hr />
			<Outlet />
			<TanStackRouterDevtools />
		</>
	);
};

export const Route = createRootRoute({ component: RootLayout });
