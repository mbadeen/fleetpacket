import type { OptionsInput, SelectOption } from "types/ui";

export const normalizeOptions = (
  options: OptionsInput,
): readonly SelectOption[] =>
  Array.isArray(options)
    ? options
    : Object.entries(options).map(([value, label]) => ({ value, label }));

export const toOptionalString = (
  value: FormDataEntryValue | null,
): string | null => {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};
