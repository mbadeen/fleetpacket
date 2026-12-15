import type { ComponentPropsWithoutRef } from "react";

import styles from "./Button.module.css";

type ButtonProps = ComponentPropsWithoutRef<"button"> &
  Readonly<{
    variant?: "primary" | "secondary";
  }>;

const Button = ({
  children,
  type = "button",
  variant = "primary",
}: ButtonProps) => (
  <button className={`${styles.button} ${styles[variant]}`} type={type}>
    {children}
  </button>
);

export default Button;
