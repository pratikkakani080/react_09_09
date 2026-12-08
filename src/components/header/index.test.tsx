import { render, screen } from "@testing-library/react";
import Header from "./index";

jest.mock("react-router", () => ({
  Link: ({
    to,
    children,
  }: {
    to: string;
    children: import("react").ReactNode;
  }) => jest.requireActual("react").createElement("a", { href: to }, children),
}));

describe("Header", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows navigation links and the logged-in user's name", async () => {
    localStorage.setItem(
      "user",
      JSON.stringify([{ email: "ada@example.com", firstName: "Ada", lastName: "Lovelace" }]),
    );
    localStorage.setItem("loggedInUser", "ada@example.com");

    render(<Header />);

    expect(await screen.findByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "blogs" })).toHaveAttribute(
      "href",
      "/blogs",
    );
  });
});
