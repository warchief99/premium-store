"use client";

import { createTheme } from "@mui/material/styles";

export type ThemeMode = "light" | "dark";

export function createAppTheme(
  mode: ThemeMode,
  direction: "rtl" | "ltr"
) {
  const isDark = mode === "dark";

  return createTheme({
    direction,

    cssVariables: true,

    palette: {
      mode,

      primary: {
        main: isDark ? "#B8A2FF" : "#6C4CE4",
        light: "#A18BFF",
        dark: "#4B2CB5",
        contrastText: "#FFFFFF",
      },

      secondary: {
        main: "#C6A76B",
        light: "#E0C58E",
        dark: "#9D7B3E",
        contrastText: "#FFFFFF",
      },

      background: {
        default: isDark ? "#10111A" : "#F8F7FC",
        paper: isDark ? "#191A26" : "#FFFFFF",
      },

      text: {
        primary: isDark ? "#F4F2FA" : "#242136",
        secondary: isDark ? "#AAA7BC" : "#777487",
      },

      divider: isDark
        ? "rgba(255,255,255,0.09)"
        : "rgba(35,25,70,0.09)",

      success: {
        main: "#2E9D78",
      },

      error: {
        main: "#D94B63",
      },

      warning: {
        main: "#E6A23C",
      },
    },

    typography: {
      fontFamily:
        direction === "rtl"
          ? "var(--font-vazir), sans-serif"
          : "var(--font-inter), Arial, sans-serif",

      h1: {
        fontWeight: 800,
        fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
        lineHeight: 1.2,
        letterSpacing: "-0.04em",
      },

      h2: {
        fontWeight: 800,
        fontSize: "clamp(2rem, 4vw, 3rem)",
        lineHeight: 1.3,
      },

      h3: {
        fontWeight: 700,
        fontSize: "1.75rem",
      },

      h4: {
        fontWeight: 700,
        fontSize: "1.4rem",
      },

      h5: {
        fontWeight: 700,
        fontSize: "1.15rem",
      },

      h6: {
        fontWeight: 700,
        fontSize: "1rem",
      },

      button: {
        fontWeight: 700,
        textTransform: "none",
      },
    },

    shape: {
      borderRadius: 16,
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: "10px 22px",
            boxShadow: "none",
            transition: "all 180ms ease",
          },

          contained: {
            "&:hover": {
              boxShadow: "0 8px 24px rgba(108,76,228,0.22)",
              transform: "translateY(-1px)",
            },
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            border: `1px solid ${
              isDark
                ? "rgba(255,255,255,0.07)"
                : "rgba(35,25,70,0.06)"
            }`,
            boxShadow: isDark
              ? "0 8px 30px rgba(0,0,0,0.15)"
              : "0 8px 30px rgba(35,25,70,0.04)",
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },

      MuiTextField: {
        defaultProps: {
          fullWidth: true,
        },
      },
    },
  });
}