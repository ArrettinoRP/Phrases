// src/ui/button/components/ButtonIconInner.tsx
import { memo } from "react";
import { Spinner } from "./Spinner";

type IconInnerIdleProps = {
  isLoading: boolean;
  icon: React.ReactNode;
  children?: never;
  className?: string;
};

type IconInnerProps = IconInnerIdleProps;

export const ButtonIconInner = memo(function ButtonIconInner({
  isLoading,
  className,
  icon,
}: IconInnerProps) {
  return (
    <span
      className={`flex h-full w-full items-center justify-center ${className ?? ""}`}
    >
      {isLoading ? <Spinner /> : icon}
    </span>
  );
});
