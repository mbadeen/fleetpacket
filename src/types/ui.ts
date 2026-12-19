export type ButtonVariant = "primary" | "secondary";

export type ToastType = "success" | "error" | "warning" | "info";

export type Toast = Readonly<{
  id: string;
  type: ToastType;
  message: string;
  isClosing?: boolean;
}>;
