import type { ComponentProps } from "react";

export type ButtonVariant = "primary" | "secondary";

export const buttonClass = (variant: ButtonVariant, className?: string) =>
  `button button-${variant}${className ? ` ${className}` : ""}`;

export function Button({
  variant = "primary",
  className,
  ...rest
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button type="button" className={buttonClass(variant, className)} {...rest} />;
}
