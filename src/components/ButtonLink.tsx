"use client";

import Link from "next/link";
import type { MouseEvent, MouseEventHandler, ReactNode } from "react";
import type { ButtonVariant } from "types/ui";
import styles from "./Button.module.css";

type ButtonLinkProps = Readonly<{
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  ariaLabel?: string;
}>;

const ButtonLink = ({
  href,
  children,
  variant = "primary",
  disabled = false,
  onClick,
  ariaLabel,
}: ButtonLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  return (
    <Link
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
      className={`${styles.button} ${styles[variant]} ${disabled ? styles.disabled : ""}`.trim()}
      href={href}
      onClick={handleClick}
      prefetch={!disabled}
      tabIndex={disabled ? -1 : undefined}
    >
      {children}
    </Link>
  );
};

export default ButtonLink;

