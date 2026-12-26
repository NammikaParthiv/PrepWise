import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaExclamationCircle, FaTimes } from "react-icons/fa";
import { NOTIFICATION_EVENT } from "../../utils/notifications.js";

function NotificationViewport() {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const showNotification = (event) => {
      setNotification({ ...event.detail, id: Date.now() });
    };

    window.addEventListener(NOTIFICATION_EVENT, showNotification);
    return () => window.removeEventListener(NOTIFICATION_EVENT, showNotification);
  }, []);

  useEffect(() => {
    if (!notification) return undefined;
    const timeout = window.setTimeout(() => setNotification(null), 3000);
    return () => window.clearTimeout(timeout);
  }, [notification]);

  if (!notification) return null;

  const isSuccess = notification.type === "success";

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex justify-center px-4 sm:top-5">
      <div
        key={notification.id}
        role={isSuccess ? "status" : "alert"}
        aria-live={isSuccess ? "polite" : "assertive"}
        className={`pointer-events-auto relative flex w-full max-w-xl items-start gap-3 overflow-hidden rounded-xl border px-4 py-3.5 shadow-xl shadow-slate-950/20 ${isSuccess ? "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-950/95 dark:text-emerald-100" : "border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-500/40 dark:bg-rose-950/95 dark:text-rose-100"}`}
      >
        {isSuccess ? (
          <FaCheckCircle className="mt-0.5 shrink-0 text-lg text-emerald-600 dark:text-emerald-400" />
        ) : (
          <FaExclamationCircle className="mt-0.5 shrink-0 text-lg text-rose-600 dark:text-rose-400" />
        )}
        <div className="min-w-0 flex-1 text-sm font-semibold leading-5 sm:text-base">
          {notification.message}
          {notification.action && (
            <Link to={notification.action.path} onClick={() => setNotification(null)} className="mt-2 inline-block rounded-lg bg-[#1558C9] px-3 py-1.5 text-sm font-bold text-white hover:bg-blue-800">
              {notification.action.label}
            </Link>
          )}
        </div>
        <button
          type="button"
          onClick={() => setNotification(null)}
          aria-label="Dismiss notification"
          className="-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-current/70 transition hover:bg-black/5 hover:text-current dark:hover:bg-white/10"
        >
          <FaTimes className="text-sm" />
        </button>
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-slate-900/10 dark:bg-white/10">
          <span className={`notification-timer-fill block h-full w-full ${isSuccess ? "bg-emerald-500" : "bg-rose-500"}`} />
        </span>
      </div>
    </div>
  );
}

export default NotificationViewport;
