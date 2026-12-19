"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Toast, ToastType } from "types/ui";

export type ToastContextValue = Readonly<{
  toasts: readonly Toast[];
  showToast: (type: ToastType, message: string) => void;
  dismissToast: (id: string) => void;
}>;

const DEFAULT_DURATION_MS = 4500;
const EXIT_DURATION_MS = 300;

export const ToastContext = createContext<ToastContextValue | null>(null);

type ToastProviderProps = Readonly<{
  children: ReactNode;
}>;

export const ToastProvider = ({ children }: ToastProviderProps) => {
  const [toasts, setToasts] = useState<readonly Toast[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  const dismissToast = useCallback((id: string) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    setToasts((prev) =>
      prev.map((toast) =>
        toast.id === id ? { ...toast, isClosing: true } : toast,
      ),
    );

    const exitTimer = setTimeout(() => {
      timersRef.current.delete(id);
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, EXIT_DURATION_MS);

    timersRef.current.set(id, exitTimer);
  }, []);

  const showToast = useCallback(
    (type: ToastType, message: string) => {
      const id = crypto.randomUUID();

      setToasts((prev) => [...prev, { id, type, message }]);

      const timer = setTimeout(() => {
        dismissToast(id);
      }, DEFAULT_DURATION_MS);

      timersRef.current.set(id, timer);
    },
    [dismissToast],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const contextValue = useMemo(
    () => ({ toasts, showToast, dismissToast }),
    [toasts, showToast, dismissToast],
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
    </ToastContext.Provider>
  );
};
