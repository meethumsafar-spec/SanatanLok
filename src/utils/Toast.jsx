import { toast } from "react-toastify";

const Toast = {
    show: (message, options = {}) => {
        toast(message, options);
    },

    success: (message, options = {}) => {
        toast.success(message, options);
    },

    error: (message, options = {}) => {
        toast.error(message, options);
    },

    info: (message, options = {}) => {
        toast.info(message, options);
    },

    warn: (message, options = {}) => {
        toast.warn(message, options);
    },

    loading: (message, options = {}) => {
        return toast.loading(message, options);
    },

    update: (toastId, options = {}) => {
        toast.update(toastId, options);
    },

    dismiss: (toastId) => {
        toast.dismiss(toastId);
    },

    dismissAll: () => {
        toast.dismiss();
    },
};

export default Toast;