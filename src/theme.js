import { createTheme } from '@mui/material/styles';

export const rtlTheme = createTheme({
  direction: 'rtl',
  typography: {
    fontFamily: '"Tajawal", "Cairo", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  },
  palette: {
    primary: {
      main: '#f57c00'
    },
    secondary: {
      main: '#29b6f6'
    },
    background: {
      default: '#fff8e1'
    }
  },
  shape: {
    borderRadius: 16
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: '1.1rem',
          paddingInline: '1.5rem',
          borderRadius: 999
        }
      }
    }
  }
});

