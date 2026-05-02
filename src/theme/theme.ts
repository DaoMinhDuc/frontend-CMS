'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6C5CE7',
      light: '#A29BFE',
      dark: '#5341D0',
    },
    secondary: {
      main: '#00B4D8',
      light: '#48CAE4',
      dark: '#0096C7',
    },
    background: {
      default: '#F5F6FA',
      paper: '#FFFFFF',
    },
    error: {
      main: '#E74C3C',
    },
    success: {
      main: '#27AE60',
    },
    warning: {
      main: '#F39C12',
    },
    text: {
      primary: '#1A1A2E',
      secondary: '#6B7280',
    },
    divider: 'rgba(107, 114, 128, 0.12)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: '#1A1A2E',
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(107, 114, 128, 0.1)',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            border: '1px solid rgba(108, 92, 231, 0.2)',
            boxShadow: '0 4px 16px rgba(108, 92, 231, 0.08)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 24px',
          fontSize: '0.875rem',
          '&.MuiButton-containedPrimary': {
            background: 'linear-gradient(135deg, #6C5CE7 0%, #00B4D8 100%)',
            color: '#FFFFFF',
            boxShadow: '0 4px 14px rgba(108, 92, 231, 0.25)',
            '&:hover': {
              background: 'linear-gradient(135deg, #7D6FEA 0%, #22C1DE 100%)',
              boxShadow: '0 6px 20px rgba(108, 92, 231, 0.35)',
            },
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: '#FAFBFC',
            '& fieldset': {
              borderColor: 'rgba(107, 114, 128, 0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(108, 92, 231, 0.4)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#6C5CE7',
            },
          },
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: '#FFFFFF',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            backgroundColor: '#F8F9FC',
            fontWeight: 700,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#6B7280',
            borderBottom: '1px solid rgba(107, 114, 128, 0.12)',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottomColor: 'rgba(107, 114, 128, 0.08)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(107, 114, 128, 0.1)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid rgba(107, 114, 128, 0.1)',
        },
      },
    },
  },
});

export default theme;
