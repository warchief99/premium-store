import {
  createTheme,
  alpha,
} from "@mui/material/styles";

export type ThemeMode = "light" | "dark";

export function createAppTheme(
  mode: ThemeMode,
  direction: "rtl" | "ltr"
) {
  const isLight = mode === "light";

  const primary = {
    main: "#EF4056",
    light: "#FF7183",
    dark: "#C92540",
    contrastText: "#FFFFFF",
  };

  return createTheme({
    direction,

    palette: {
      mode,

      primary,

      secondary: {
        main: "#424750",
        light: "#737985",
        dark: "#252930",
        contrastText: "#FFFFFF",
      },

      error: {
        main: "#D32F2F",
      },

      success: {
        main: "#2E9B65",
      },

      warning: {
        main: "#F5A623",
      },

      background: {
        default: isLight ? "#F5F5F5" : "#121212",
        paper: isLight ? "#FFFFFF" : "#1E1E1E",
      },

      text: {
        primary: isLight ? "#3F4064" : "#F1F1F5",
        secondary: isLight ? "#767790" : "#A8A8B3",
        disabled: isLight ? "#B5B5C0" : "#666670",
      },

      divider: isLight ? "#E0E0E6" : "#35353D",

      action: {
        hover: isLight
          ? "rgba(0,0,0,0.04)"
          : "rgba(255,255,255,0.06)",

        selected: isLight
          ? alpha(primary.main, 0.09)
          : alpha(primary.light, 0.14),
      },
    },

    shape: {
      borderRadius: 12,
    },

    typography: {
      fontFamily:
        direction === "rtl"
          ? "Vazirmatn, Tahoma, Arial, sans-serif"
          : "Arial, Helvetica, sans-serif",

      h1: {
        fontWeight: 900,
        letterSpacing: "-0.03em",
      },

      h2: {
        fontWeight: 800,
        letterSpacing: "-0.02em",
      },

      h3: {
        fontWeight: 800,
      },

      h4: {
        fontWeight: 800,
      },

      h5: {
        fontWeight: 800,
      },

      h6: {
        fontWeight: 700,
      },

      button: {
        fontWeight: 700,
        textTransform: "none",
      },
    },

   components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: mode === "dark" ? "#121212" : "#f5f5f5",
          transition: "background-color 180ms ease",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        rounded: {
          borderRadius: 12,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid",
          borderColor: mode === "dark" ? "#303030" : "#eeeeee",
          boxShadow: "none",
          backgroundImage: "none",
          transition: "border-color 180ms ease, box-shadow 180ms ease",

          "&:hover": {
            borderColor: mode === "dark" ? "#555555" : "#d8d8d8",
            boxShadow:
              mode === "dark"
                ? "0 4px 16px rgba(0,0,0,0.18)"
                : "0 4px 16px rgba(0,0,0,0.05)",
          },
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
          fontWeight: 700,
          minHeight: 40,
          boxShadow: "none",
        },

        contained: {
          "&:hover": {
            boxShadow: "none",
          },
        },

        containedPrimary: {
          "&:hover": {
            backgroundColor: "#d93449",
          },
        },

        outlined: {
          borderColor: mode === "dark" ? "#444444" : "#e0e0e0",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        size: "small",
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: mode === "dark" ? "#1c1c1c" : "#ffffff",

          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: mode === "dark" ? "#383838" : "#e0e0e0",
          },

          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: mode === "dark" ? "#666666" : "#bdbdbd",
          },

          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderWidth: 1,
          },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 600,
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: mode === "dark" ? "#303030" : "#eeeeee",
        },
      },
    },

    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: "10px !important",
          border: "1px solid",
          borderColor: mode === "dark" ? "#303030" : "#eeeeee",
          boxShadow: "none",
          backgroundImage: "none",

          "&::before": {
            display: "none",
          },
        },
      },
    },
  },
  });
}