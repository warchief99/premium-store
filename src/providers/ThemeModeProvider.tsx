"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  ThemeProvider,
  CssBaseline,
} from "@mui/material";

import {
  createAppTheme,
  type ThemeMode,
} from "@/theme";

type Direction = "rtl" | "ltr";

type ThemeModeContextType = {
  mode: ThemeMode;
  toggleMode: () => void;
};

const ThemeModeContext =
  createContext<ThemeModeContextType | null>(null);

type Props = {
  children: ReactNode;
  direction: Direction;
};

export default function ThemeModeProvider({
  children,
  direction,
}: Props) {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("NOVA_THEME");

    if (savedMode === "dark" || savedMode === "light") {
      setMode(savedMode);
    }

    setMounted(true);
  }, []);

  const toggleMode = () => {
    setMode((currentMode) => {
      const nextMode =
        currentMode === "light" ? "dark" : "light";

      localStorage.setItem("NOVA_THEME", nextMode);

      document.documentElement.dataset.theme = nextMode;
      document.documentElement.style.colorScheme = nextMode;

      return nextMode;
    });
  };

  const theme = useMemo(
    () => createAppTheme(mode, direction),
    [mode, direction]
  );

  const contextValue = useMemo(
    () => ({
      mode,
      toggleMode,
    }),
    [mode]
  );

  // تا قبل از تعیین تم، محتوای صفحه نمایش داده نمی‌شود.
  if (!mounted) {
    return null;
  }

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);

  if (!context) {
    throw new Error(
      "useThemeMode must be used inside ThemeModeProvider"
    );
  }

  return context;
}