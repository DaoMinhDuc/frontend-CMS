'use client';
import React from 'react';
import { Snackbar, Alert, AlertColor } from '@mui/material';

export interface SnackState {
  open: boolean;
  message: string;
  severity: AlertColor;
}

interface AppSnackbarProps {
  state: SnackState;
  onClose: () => void;
}

export default function AppSnackbar({ state, onClose }: AppSnackbarProps) {
  return (
    <Snackbar open={state.open} autoHideDuration={4000} onClose={onClose}>
      <Alert severity={state.severity} variant="filled" onClose={onClose}>
        {state.message}
      </Alert>
    </Snackbar>
  );
}
