import type { MouseEventHandler, ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = Readonly<{
  children: ReactNode;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  "aria-label"?: string;
}>;

const Button = ({
  children,
  variant = "primary",
  type = "button",
  disabled,
  onClick,
  "aria-label": ariaLabel,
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
