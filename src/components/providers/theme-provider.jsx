"use client";

import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

// 👉 Context to share mode and toggle function
const ThemeModeContext = createContext({
  mode: "light",
  toggleTheme: () => { },
});

export function useThemeMode() {
  return useContext(ThemeModeContext);
}

export default function ThemeWrapper({ children }) {
  const [mode, setMode] = useState("light");

  // Load saved or system preference
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setMode(saved);
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setMode("dark");
    }
  }, []);

  // Persist + sync Tailwind class
  useEffect(() => {
    localStorage.setItem("theme", mode);
    const root = document.documentElement;
    if (mode === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [mode]);

  const toggleTheme = () => setMode((prev) => (prev === "light" ? "dark" : "light"));

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "dark"
            ? {
              background: { default: "#121212", paper: "#1e1e1e" },
              text: { primary: "#ffffff" },
            }
            : {
              background: { default: "#fafafa", paper: "#ffffff" },
              text: { primary: "#000000" },
            }),
        },
        typography: { fontFamily: "'Roboto', sans-serif" },
      }),
    [mode]
  );

  return (
    <ThemeModeContext.Provider value={{ mode, toggleTheme }}>
      <AppRouterCacheProvider options={{ key: "css" }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </AppRouterCacheProvider>
    </ThemeModeContext.Provider>
  );
}
