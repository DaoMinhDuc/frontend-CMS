'use client';
import { useState, useCallback } from 'react';
import { AlertColor } from '@mui/material';
import { SnackState } from '@/components/shared';

/**
 * Shared hook for snackbar notifications
 */
export function useSnackbar() {
  const [snack, setSnack] = useState<SnackState>({
    open: false,
    message: '',
    severity: 'success',
  });

  const showSnack = useCallback((message: string, severity: AlertColor = 'success') => {
    setSnack({ open: true, message, severity });
  }, []);

  const closeSnack = useCallback(() => {
    setSnack((prev) => ({ ...prev, open: false }));
  }, []);

  const showError = useCallback((err: unknown, fallback = 'Có lỗi xảy ra') => {
    const error = err as { response?: { data?: { message?: string | string[] } } };
    const msg = error.response?.data?.message;
    const text = Array.isArray(msg) ? msg.join(', ') : msg || fallback;
    showSnack(text, 'error');
  }, [showSnack]);

  return { snack, showSnack, showError, closeSnack };
}
