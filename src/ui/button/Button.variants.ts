// src/ui/button/Button.variants.ts
import { cva } from "class-variance-authority";

export const VARIANTS = {
  primary: [
    "bg-blue-600 text-white",
    "hover:bg-blue-700",
    "focus-visible:ring-blue-600",
    "dark:bg-blue-700 dark:hover:bg-blue-800 dark:focus-visible:ring-blue-600",
  ].join(" "),

  secondary: [
    "bg-gray-200 text-gray-900",
    "hover:bg-gray-300",
    "focus-visible:ring-gray-400",
    "dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 dark:focus-visible:ring-gray-500",
  ].join(" "),

  outline: [
    "border border-gray-300 text-gray-900",
    "hover:bg-gray-100",
    "focus-visible:ring-gray-400",
    "dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800/60 dark:focus-visible:ring-gray-500",
  ].join(" "),

  ghost: [
    "bg-transparent text-gray-900",
    "hover:bg-gray-100",
    "focus-visible:ring-gray-400",
    "dark:bg-transparent dark:text-gray-100 dark:hover:bg-gray-800/60 dark:focus-visible:ring-gray-500",
  ].join(" "),

  danger: [
    "bg-red-600 text-white",
    "hover:bg-red-700",
    "focus-visible:ring-red-600",
    "dark:bg-red-700 dark:hover:bg-red-800 dark:focus-visible:ring-red-600",
  ].join(" "),
} as const;

export const SIZES = {
  sm: "h-9 px-3 text-sm gap-2",
  md: "h-10 px-4 gap-2",
  lg: "h-11 px-5 text-base gap-2.5",
  icon: "h-10 w-10 p-0",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

export const BUTTON_VARIANTS = Object.keys(VARIANTS) as ButtonVariant[];
export const BUTTON_SIZES = Object.keys(SIZES) as ButtonSize[];

export const buttonStyles = cva(
  [
    "inline-flex items-center justify-center rounded-md font-medium",
    "transition-colors select-none",
    // focus ring
    "focus-visible:outline-none focus-visible:ring-2",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-white",
    "dark:focus-visible:ring-offset-gray-950",
    // states
    "disabled:opacity-50 disabled:pointer-events-none",
    "data-[state=loading]:pointer-events-none",
    "aria-pressed:translate-y-[1px]",
  ].join(" "),
  {
    variants: {
      variant: VARIANTS,
      size: SIZES,
      fullWidth: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
