import type { ChangeEvent } from "react";
import type { OptionsInput } from "types/ui";
import { normalizeOptions } from "utils/ui";
import styles from "./FormFields.module.css";

type SelectInputProps = Readonly<{
  id: string;
  name: string;
  label: string;
  options: OptionsInput;
  value: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
}>;

const SelectInput = ({
  id,
  name,
  label,
  options,
  value,
  onChange,
  placeholder,
  required,
  disabled,
  error,
}: SelectInputProps) => {
  const errorId = `${id}-error`;
  const normalizedOptions = normalizeOptions(options);

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        <span>
          {label}
          {required && (
            <span aria-hidden="true" className={styles.required}>
              *
            </span>
          )}
        </span>
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${styles.input} ${error ? styles.inputInvalid : ""}`.trim()}
        >
          {placeholder && (
            <option value="" disabled={required}>
              {placeholder}
            </option>
          )}
          {normalizedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};

export default SelectInput;

