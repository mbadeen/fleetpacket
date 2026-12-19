"use client";

import { useContext } from "react";
import { ToastContext, type ToastContextValue } from "contexts/ToastProvider";

export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return context;
};
