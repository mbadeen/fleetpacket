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

export type FormFieldErrors<TFieldName extends string> = Readonly<
  Partial<Record<TFieldName, string>>
>;

export type ActionStatus = "idle" | "success" | "error";

export type ActionState<
  TFieldErrors extends Record<string, string | undefined> = Record<
    string,
    string | undefined
  >,
  TData extends Record<string, unknown> = Record<string, unknown>,
> = Readonly<
  {
    status: ActionStatus;
    message: string;
    fieldErrors?: TFieldErrors;
  } & TData
>;
