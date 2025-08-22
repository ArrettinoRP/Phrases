import type { BaseInnerProps } from "../Button";
import { Spinner } from "./Spinner";

type TextInnerProps = BaseInnerProps & {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

export const ButtonTextInner = ({
  loading,
  leftIcon,
  rightIcon,
  children,
}: TextInnerProps) => {
  return (
    <span className="inline-flex items-center gap-2">
      {leftIcon && (
        <span
          data-testid="left-wrapper"
          className="inline-flex"
          aria-hidden="true"
        >
          {leftIcon}
        </span>
      )}

      {loading ? (
        <span className="inline-flex min-w-[6ch] items-center justify-center gap-2">
          <Spinner />
        </span>
      ) : (
        <span className="inline-block min-w-[6ch]">{children}</span>
      )}

      {rightIcon && (
        <span
          data-testid="right-wrapper"
          className="inline-flex"
          aria-hidden="true"
        >
          {rightIcon}
        </span>
      )}
    </span>
  );
};
