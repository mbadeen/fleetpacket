export type ButtonVariant = "primary" | "secondary";

export type ToastType = "success" | "error" | "warning" | "info";

export type Toast = Readonly<{
  id: string;
  type: ToastType;
  message: string;
  isClosing?: boolean;
}>;

export type SelectOption = Readonly<{
  value: string;
  label: string;
}>;

export type OptionsInput =
  | readonly SelectOption[]
  | Readonly<Record<string, string>>;
