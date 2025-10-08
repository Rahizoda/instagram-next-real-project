import { useState, useMemo, useEffect } from "react";
import { createTheme } from "@mui/material/styles";

export default function useDarkSide() {
  const [mode, setMode] = useState(() => {
    // Load from localStorage or system preference
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  // Save to localStorage whenever mode changes
  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Build MUI theme
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "dark"
            ? {
              background: { default: "#121212", paper: "#1e1e1e" },
              text: { primary: "#fff" },
            }
            : {
              background: { default: "#fafafa", paper: "#fff" },
              text: { primary: "#000" },
            }),
        },
      }),
    [mode]
  );

  return { theme, mode, toggleMode };
}
