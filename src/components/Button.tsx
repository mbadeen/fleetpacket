import type { MouseEventHandler, ReactNode } from "react";
import type { ButtonVariant } from "types/ui";

import styles from "./Button.module.css";

type ButtonProps = Readonly<{
  children: ReactNode;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  ariaLabel?: string;
}>;

const Button = ({
  children,
  variant = "primary",
  type = "button",
  disabled,
  onClick,
  ariaLabel,
}: ButtonProps) => {
  return (
    <button
      aria-label={ariaLabel}
      className={`${styles.button} ${styles[variant]}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;

