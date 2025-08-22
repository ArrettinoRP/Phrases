// src/ui/button/tests/Button.a11y.test.tsx
import { render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { configureAxe } from "jest-axe";
import { Button } from "../Button";

const Icon = () => <svg aria-hidden="true" />;
const FALLBACK = "Cargando…";
const CUSTOM = "Processing";

const axeConfigured = configureAxe({
  rules: { "color-contrast": { enabled: false } },
});

function expectLoadingA11y(name: string, expected: string) {
  const btn = screen.getByRole("button", { name });
  expect(btn).toBeDisabled();
  expect(btn).toHaveAttribute("aria-busy", "true");
  const status = within(btn).getByRole("status", { hidden: true });
  expect(status).toHaveTextContent(expected);
}

describe("<Button /> a11y", () => {
  it("smoke: text and icon-only have no axe violations (single run)", async () => {
    const { container } = render(
      <>
        <Button text="Save" />
        <Button aria-label="Add" size="icon" icon={<Icon />} />
      </>,
    );
    const results = await axeConfigured(container);
    expect(results).toHaveNoViolations();
  });

  it.each([
    {
      name: "Save",
      node: <Button loading text="Save" />,
      updated: <Button loading text="Save" loadingLiveText={CUSTOM} />,
    },
    {
      name: "Add",
      node: <Button loading size="icon" icon={<Icon />} aria-label="Add" />,
      updated: (
        <Button
          loading
          size="icon"
          icon={<Icon />}
          aria-label="Add"
          loadingLiveText={CUSTOM}
        />
      ),
    },
  ])(
    "loading announces fallback y luego custom liveText (%s)",
    ({ name, node, updated }) => {
      const { rerender } = render(node);
      expectLoadingA11y(name, FALLBACK);
      rerender(updated);
      expectLoadingA11y(name, CUSTOM);
    },
  );
});
