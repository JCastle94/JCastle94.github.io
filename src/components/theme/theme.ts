import { createTheme } from "@mui/material/styles";

const getDesignTokens = (mode: "light" | "dark") => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#6d4aff" },
          background: { default: "#ffffff", paper: "#f5f5f5" },
        }
      : {
          primary: { main: "#6d4aff" },
          background: { default: "#011627", paper: "#191970" },
        }),
  },
});

export const lightTheme = createTheme(getDesignTokens("light"));
export const darkTheme = createTheme(getDesignTokens("dark"));
