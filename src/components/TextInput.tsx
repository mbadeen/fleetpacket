import type { ChangeEvent } from "react";
import { useState } from "react";
import styles from "./FormFields.module.css";

type TextInputProps = Readonly<{
  id: string;
  name: string;
  label: string;
  type?: "text" | "number";
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  maxLength?: number;
  error?: string;
}>;

const TextInput = ({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  disabled,
  min,
  max,
  maxLength,
  error,
}: TextInputProps) => {
  const errorId = `${id}-error`;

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
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          min={min}
          max={max}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${styles.input} ${error ? styles.inputInvalid : ""}`.trim()}
        />
      </label>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};

export default TextInput;
