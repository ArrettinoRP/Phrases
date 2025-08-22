// src/ui/button/Button.tsx
import { memo, forwardRef } from "react";
import { twMerge } from "tailwind-merge";
import { buttonStyles, BUTTON_SIZES, BUTTON_VARIANTS } from "./Button.variants";
import type { ButtonProps } from "./Button.types";
import { ButtonTextInner } from "./components/ButtonTextInner";
import { ButtonIconInner } from "./components/ButtonIconInner";

type Variant = (typeof BUTTON_VARIANTS)[number];
type Size = (typeof BUTTON_SIZES)[number];

export type BaseInnerProps = {
  loading: boolean;
  children?: React.ReactNode;
};

export const Button = memo(
  forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      className,
      leftIcon,
      rightIcon,
      loadingLiveText,
      "aria-label": ariaLabel,
      type = "button",
      disabled,
      text,
      icon,
      ...rest
    },
    ref,
  ) {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        data-variant={variant}
        aria-label={ariaLabel || text}
        data-size={size}
        className={twMerge(
          buttonStyles({
            variant: variant as Variant,
            size: size as Size,
            fullWidth,
          }),
          className,
        )}
        {...rest}
      >
        {loading && (
          <span className="sr-only" role="status">
            {loadingLiveText?.trim() || "Cargando…"}
          </span>
        )}
        {size === "icon" ? (
          <ButtonIconInner isLoading={loading} icon={icon!} />
        ) : (
          <ButtonTextInner
            loading={loading}
            leftIcon={leftIcon}
            rightIcon={rightIcon}
          >
            {text}
          </ButtonTextInner>
        )}
      </button>
    );
  }),
);
