import type { OptionsInput, SelectOption } from "types/ui";

export const normalizeOptions = (
  options: OptionsInput,
): readonly SelectOption[] =>
  Array.isArray(options)
    ? options
    : Object.entries(options).map(([value, label]) => ({ value, label }));
