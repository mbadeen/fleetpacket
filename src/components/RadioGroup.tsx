import type { ChangeEvent } from "react";
import RadioInput from "components/RadioInput";
import type { OptionsInput } from "types/ui";
import { normalizeOptions } from "utils/ui";
import styles from "./RadioGroup.module.css";

type RadioGroupProps = Readonly<{
  name: string;
  legend: string;
  options: OptionsInput;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  error?: string;
}>;

const RadioGroup = ({
  name,
  legend,
  options,
  value,
  onChange,
  disabled,
  error,
}: RadioGroupProps) => {
  const normalizedOptions = normalizeOptions(options);

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {normalizedOptions.map((option) => (
          <RadioInput
            key={option.value}
            id={`${name}-${option.value}`}
            name={name}
            value={option.value}
            label={option.label}
            checked={value === option.value}
            onChange={onChange}
            disabled={disabled}
          />
        ))}
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </fieldset>
  );
};

export default RadioGroup;
