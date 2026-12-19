"use client";

import { useToast } from "hooks/useToast";
import styles from "./ToastViewport.module.css";

const ToastViewport = () => {
  const { toasts, dismissToast } = useToast();

  return toasts.length ? (
    <aside aria-label="Notifications" className={styles.viewport}>
      {toasts.map((toast) => (
        <output
          key={toast.id}
          aria-live={toast.type === "error" ? "assertive" : "polite"}
          className={`${styles.toast} ${styles[toast.type]} ${toast.isClosing ? styles.closing : ""}`.trim()}
        >
          <p className={styles.message}>{toast.message}</p>
          <button
            type="button"
            aria-label="Dismiss notification"
            className={styles.closeButton}
            onClick={() => dismissToast(toast.id)}
          >
            ×
          </button>
        </output>
      ))}
    </aside>
  ) : null;
};

export default ToastViewport;
