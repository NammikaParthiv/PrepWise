const NOTIFICATION_EVENT = "prepwise:notification";

export const notify = (message, type = "error") => {
  window.dispatchEvent(
    new CustomEvent(NOTIFICATION_EVENT, {
      detail: { message: String(message), type },
    }),
  );
};

export const notifySuccess = (message) => notify(message, "success");
export const notifyError = (message) => notify(message, "error");
export { NOTIFICATION_EVENT };
