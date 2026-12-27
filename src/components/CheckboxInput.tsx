import type { ChangeEvent } from "react";
import styles from "./CheckboxInput.module.css";

type CheckboxInputProps = Readonly<{
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  description?: string;
  disabled?: boolean;
}>;

const CheckboxInput = ({
  id,
  name,
  label,
  checked,
  onChange,
  description,
  disabled,
}: CheckboxInputProps) => (
  <label className={styles.wrapper} htmlFor={id}>
    <input
      id={id}
      name={name}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className={styles.checkbox}
    />
    <span className={styles.text}>
      <span className={styles.label}>{label}</span>
      {description && <span className={styles.description}>{description}</span>}
    </span>
  </label>
);

export default CheckboxInput;
