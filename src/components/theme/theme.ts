import { createTheme } from '@mui/material/styles';

const getDesignTokens = (mode: 'light' | 'dark') => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          primary: { main: '#6d4aff' },
          background: { default: '#ffffff', paper: '#f5f5f5' },
        }
      : {
          primary: { main: '#6d4aff' },
          background: { default: '#1a1a2e', paper: '#2d2d4a' },
        }),
  },
});

export const lightTheme = createTheme(getDesignTokens('light'));
export const darkTheme = createTheme(getDesignTokens('dark'));