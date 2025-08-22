// src/ui/button/Button.test.tsx
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { createRef } from "react";
import { Button } from "../Button";

const RightIcon = () => <svg data-testid="right-icon" aria-hidden="true" />;
const LeftIcon = () => <svg data-testid="left-icon" aria-hidden="true" />;

describe("Button", () => {
  it("default type is 'button'", () => {
    const LABEL = "Save";
    render(<Button text={LABEL} />);
    const btn = screen.getByRole("button", { name: LABEL });
    expect(btn).toHaveAttribute("type", "button");
  });

  it("respects explicit type='submit'", () => {
    const LABEL = "Submit";
    render(<Button type="submit" text={LABEL} />);
    const btn = screen.getByRole("button", { name: LABEL });
    expect(btn).toHaveAttribute("type", "submit");
  });

  it("forwards ref to native <button>", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});

describe("<Button /> composition", () => {
  it("renders leftIcon and rightIcon", () => {
    render(
      <Button leftIcon={<LeftIcon />} rightIcon={<RightIcon />} text="Icon" />,
    );
    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(<Button className="u-custom" text="Classy" />);
    const btn = screen.getByRole("button", { name: "Classy" });
    expect(btn).toHaveClass("u-custom");
  });
});
