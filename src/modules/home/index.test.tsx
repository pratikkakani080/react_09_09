import { render, screen } from "@testing-library/react";
import Home from "./index";

jest.mock("react-router", () => ({
  Link: ({
    to,
    children,
  }: {
    to: string;
    children: import("react").ReactNode;
  }) => jest.requireActual("react").createElement("a", { href: to }, children),
}));

describe("Home", () => {
  it("renders the home page", () => {
    render(<Home />);

    expect(screen.getByText("Home")).toBeInTheDocument();
  });
});
