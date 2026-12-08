import { render, screen } from "@testing-library/react";
import Footer from "./index";

describe("Footer", () => {
  it("renders the footer", () => {
    render(<Footer />);

    expect(screen.getByText("Footer")).toBeInTheDocument();
  });
});
