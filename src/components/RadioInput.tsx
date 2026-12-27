import type { ChangeEvent } from "react";
import styles from "./RadioInput.module.css";

type RadioInputProps = Readonly<{
  id: string;
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}>;

const RadioInput = ({
  id,
  name,
  value,
  label,
  checked,
  onChange,
  disabled,
}: RadioInputProps) => (
  <label className={styles.option} htmlFor={id}>
    <input
      id={id}
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className={styles.radio}
    />
    <span>{label}</span>
  </label>
);

export default RadioInput;
