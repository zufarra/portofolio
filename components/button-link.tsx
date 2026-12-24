import type { ComponentProps } from "react";
import { buttonClass, type ButtonVariant } from "./button";
import { RouteLink } from "./route-link";

/** Looks like Button, but goes somewhere. */
export function ButtonLink({
  variant = "primary",
  className,
  ...rest
}: ComponentProps<typeof RouteLink> & { variant?: ButtonVariant }) {
  return <RouteLink className={buttonClass(variant, className)} {...rest} />;
}
