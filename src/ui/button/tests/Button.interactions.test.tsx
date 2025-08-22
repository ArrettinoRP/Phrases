// src/ui/button/tests/Button.interactions.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";
import { Button } from "../Button";

type Activation = (
  btn: HTMLElement,
  user: ReturnType<typeof userEvent.setup>,
) => Promise<void>;

const ACTIVATIONS: ReadonlyArray<[label: string, Activation]> = [
  [
    "Enter",
    async (_btn, user) => {
      await user.keyboard("{Enter}");
    },
  ],
  [
    "Space",
    async (_btn, user) => {
      await user.keyboard(" ");
    },
  ],
  [
    "Click",
    async (btn, user) => {
      await user.click(btn);
    },
  ],
] as const;

afterEach(() => vi.clearAllMocks());

describe("<Button /> interactions", () => {
  describe("enabled", () => {
    it.each(ACTIVATIONS)("fires onClick on %s", async (_label, activate) => {
      const user = userEvent.setup({ delay: null });
      const onClick = vi.fn();

      render(<Button onClick={onClick} text="Press" />);
      const btn = screen.getByRole("button", { name: "Press" });

      await user.tab();
      expect(btn).toHaveFocus();

      await activate(btn, user);
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("disabled", () => {
    it("is disabled, not focusable, and clicking does not fire", async () => {
      const user = userEvent.setup({ delay: null });
      const onClick = vi.fn();

      render(<Button disabled onClick={onClick} text="Disabled" />);
      const btn = screen.getByRole("button", { name: "Disabled" });

      expect(btn).toHaveAttribute("disabled"); // nativo
      expect(btn).toBeDisabled();

      await user.tab();
      expect(btn).not.toHaveFocus();

      await user.click(btn);
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("loading", () => {
    it("acts disabled: not focusable and clicking does not fire", async () => {
      const user = userEvent.setup({ delay: null });
      const onClick = vi.fn();

      render(<Button loading onClick={onClick} text="Loading" />);
      const btn = screen.getByRole("button", { name: "Loading" });

      expect(btn).toBeDisabled();
      expect(btn).toHaveAttribute("disabled");

      await user.tab();
      expect(btn).not.toHaveFocus();

      await user.click(btn);
      expect(onClick).not.toHaveBeenCalled();
    });
  });
});
