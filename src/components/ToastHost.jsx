import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';
import { removeToast } from '../slices/toastSlice.js';

function ToastHost() {
  const toasts = useAppSelector((state) => state.toast.queue);
  const dispatch = useAppDispatch();
  const handleClose = useCallback((id) => dispatch(removeToast(id)), [dispatch]);

  return (
    <div className="toast-host">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={handleClose} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onClose(toast.id), 3500);
    return () => window.clearTimeout(timer);
  }, [toast.id, onClose]);

  return (
    <div className={`toast ${toast.type}`}>
      <span>{toast.message}</span>
      <button type="button" onClick={() => onClose(toast.id)}>
        ×
      </button>
    </div>
  );
}

export default ToastHost;
