import { createTheme } from '@mui/material/styles';

// Helper to create a MUI theme based on the provided mode ('light' or 'dark')
export const getTheme = (mode = 'light') =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? '#6366f1' : '#818cf8',       // Indigo family
        light: mode === 'light' ? '#818cf8' : '#a5b4fc',
        dark: mode === 'light' ? '#4f46e5' : '#6366f1',
      },
      secondary: {
        main: mode === 'light' ? '#ec4899' : '#f472b6',       // Pink family
        light: mode === 'light' ? '#f472b6' : '#f9a8d4',
        dark: mode === 'light' ? '#db2777' : '#ec4899',
      },
      background: {
        default: mode === 'light' ? '#f0f4ff' : '#0a0e1a',
        paper: mode === 'light'
          ? 'rgba(255, 255, 255, 0.72)'
          : 'rgba(17, 24, 48, 0.75)',
      },
      text: {
        primary: mode === 'light' ? '#1e1b4b' : '#e0e7ff',
        secondary: mode === 'light' ? '#4338ca' : '#a5b4fc',
      },
      success: {
        main: '#10b981',
      },
      error: {
        main: '#ef4444',
      },
      divider: mode === 'light'
        ? 'rgba(99, 102, 241, 0.12)'
        : 'rgba(129, 140, 248, 0.12)',
    },
    typography: {
      fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
      fontWeightLight: 300,
      fontWeightRegular: 400,
      fontWeightMedium: 500,
      fontWeightBold: 700,
      h4: {
        fontWeight: 800,
        letterSpacing: '-0.02em',
      },
      h6: {
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      body1: {
        fontWeight: 400,
        letterSpacing: '0.01em',
      },
      button: {
        fontWeight: 600,
        letterSpacing: '0.02em',
      },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarWidth: 'thin',
            '&::-webkit-scrollbar': { width: 6 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: 3,
              backgroundColor: 'rgba(99,102,241,0.3)',
            },
          },
        },
      },
      // Glass-style AppBar
      MuiAppBar: {
        styleOverrides: {
          root: {
            background: 'transparent',
            boxShadow: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 12,
            padding: '10px 24px',
            fontWeight: 600,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          },
          contained: {
            boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
            '&:hover': {
              boxShadow: '0 6px 20px rgba(99, 102, 241, 0.55)',
              transform: 'translateY(-1px)',
            },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              transition: 'all 0.3s ease',
              '&.Mui-focused': {
                boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.18)',
              },
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(99, 102, 241, 0.08)',
          },
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          root: {
            transition: 'all 0.2s ease',
            '&:hover': {
              transform: 'scale(1.15)',
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            transition: 'all 0.25s ease',
            '&:hover': {
              transform: 'scale(1.12)',
            },
          },
        },
      },
      MuiListItem: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            transition: 'all 0.25s ease',
          },
        },
      },
    },
  });

// Default light theme export (used for initial render)
const defaultTheme = getTheme('light');
export default defaultTheme;
