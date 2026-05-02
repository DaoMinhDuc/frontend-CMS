'use client';
import React from 'react';
import { Button, ButtonProps } from '@mui/material';

interface AppButtonProps extends ButtonProps {
  gradient?: boolean;
}

export default function AppButton({ gradient = false, sx, ...props }: AppButtonProps) {
  return (
    <Button
      {...props}
      sx={{
        ...(gradient && {
          background: 'linear-gradient(135deg, #7C4DFF 0%, #448AFF 100%)',
          boxShadow: '0 4px 16px rgba(124, 77, 255, 0.3)',
          '&:hover': {
            background: 'linear-gradient(135deg, #9C6FFF 0%, #668AFF 100%)',
            boxShadow: '0 6px 24px rgba(124, 77, 255, 0.4)',
          },
        }),
        ...sx,
      }}
    />
  );
}
