// Button.types.ts
import type React from "react";
import type { ButtonVariant, ButtonSize } from "./Button.variants";

type NonIconSize = Exclude<ButtonSize, "icon">;

type CommonButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
  loadingLiveText?: string;
};

export type TextualButtonProps = CommonButtonProps & {
  text: string;
  children?: never;
  icon?: never;
  size?: NonIconSize;
  "aria-label"?: never;
};

export type IconOnlyButtonProps = CommonButtonProps & {
  icon: React.ReactNode;
  children?: never;
  text?: never;
  size: "icon";
  "aria-label": string;
};

export type ButtonProps = TextualButtonProps | IconOnlyButtonProps;
