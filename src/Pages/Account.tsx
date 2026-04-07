import { Button, Field, Input } from "@chakra-ui/react";
import { useForm } from "@tanstack/react-form";

import "./Account.scss";
import { useNavigate } from "@tanstack/react-router";
import { useDispatch, useSelector } from "react-redux";
import {
	updateAccountData,
	type AccountType,
} from "@/store/slices/accountSlice";

function Account() {
	const account = useSelector(
		(state: { account: AccountType }) => state.account,
	);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const form = useForm({
		defaultValues: {
			firstName: account.firstName || "",
			familyName: account.familyName || "",
			licensePlate: account.licensePlate || "",
			carMake: account.carMake || "",
			carModel: account.carModel || "",
		},
		onSubmit: async ({ value }) => {
			console.log({ value });

			dispatch(updateAccountData(value));
			navigate({
				to: "/parking",
			});
		},
	});

	return (
		<div className="formContainer">
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					await form.handleSubmit();
				}}
			>
				<form.Field name="firstName">
					{(field) => (
						<Field.Root>
							<Field.Label>
								Voornaam
								<Field.RequiredIndicator />
							</Field.Label>
							<Input
								name={field.name}
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						</Field.Root>
					)}
				</form.Field>

				<form.Field name="familyName">
					{(field) => (
						<Field.Root>
							<Field.Label>
								Achternaam
								<Field.RequiredIndicator />
							</Field.Label>
							<Input
								name={field.name}
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						</Field.Root>
					)}
				</form.Field>

				<form.Field name="licensePlate">
					{(field) => (
						<Field.Root>
							<Field.Label>
								Nummerplaat
								<Field.RequiredIndicator />
							</Field.Label>
							<Input
								name={field.name}
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						</Field.Root>
					)}
				</form.Field>

				<form.Field name="carMake">
					{(field) => (
						<Field.Root>
							<Field.Label>
								Auto merk
								<Field.RequiredIndicator />
							</Field.Label>
							<Input
								name={field.name}
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						</Field.Root>
					)}
				</form.Field>

				<form.Field name="carModel">
					{(field) => (
						<Field.Root>
							<Field.Label>
								Auto model
								<Field.RequiredIndicator />
							</Field.Label>
							<Input
								name={field.name}
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						</Field.Root>
					)}
				</form.Field>

				<Button type="submit">Opslaan</Button>
			</form>
		</div>
	);
}

export default Account;
