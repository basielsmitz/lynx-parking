import { Field, Input, Button } from "@chakra-ui/react";
import { useForm } from "@tanstack/react-form";

import "./Account.scss";

function Account() {
	const form = useForm({
		defaultValues: {
			firstName: "",
			familyName: "",
			licensePlate: "",
			carMake: "",
			carModel: "",
		},
		onSubmit: async ({ value }) => {
			console.log({ value });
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
