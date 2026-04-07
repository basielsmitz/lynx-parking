import { render, screen } from "@testing-library/react";

function TestComponent() {
	return <div>Hello world</div>;
}

describe("TestComponent", () => {
	it("renders text", () => {
		render(<TestComponent />);
		expect(screen.getByText("Hello world")).toBeInTheDocument();
	});
});
