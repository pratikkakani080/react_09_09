import { fireEvent, render, screen } from "@testing-library/react";
import Button from "./index";

describe("Button", () => {
  it("renders its label and calls its click handler", () => {
    const onButtonClick = jest.fn();

    render(
      <Button
        bgColor="blue"
        buttonName="Save"
        onButtonClick={onButtonClick}
      />,
    );

    const button = screen.getByRole("button", { name: "Save" });
    expect(button.style.backgroundColor).toBe("blue");

    fireEvent.click(button);
    expect(onButtonClick).toHaveBeenCalledTimes(1);
  });

  it("uses its default label and background color", () => {
    render(<Button />);

    expect(screen.getByRole("button", { name: "Click me" }).style.backgroundColor).toBe(
      "red",
    );
  });
});
