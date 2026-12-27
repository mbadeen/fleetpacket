import type { ChangeEvent } from "react";
import styles from "./FormFields.module.css";

type FileInputProps = Readonly<{
  id: string;
  name: string;
  label: string;
  accept?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}>;

const FileInput = ({
  id,
  name,
  label,
  accept,
  hint,
  required,
  disabled,
  onChange,
  error,
}: FileInputProps) => {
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
          type="file"
          accept={accept}
          required={required}
          disabled={disabled}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${styles.input} ${error ? styles.inputInvalid : ""}`.trim()}
        />
      </label>
      {hint && !error && <p className={styles.hint}>{hint}</p>}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};

export default FileInput;
