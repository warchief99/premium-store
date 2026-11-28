"use client";

import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import {
  DarkModeRounded,
  LightModeRounded,
} from "@mui/icons-material";

import { useThemeMode } from
  "@/providers/ThemeModeProvider";

export default function ThemeToggle() {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Tooltip
      title={
        mode === "light"
          ? "Dark mode"
          : "Light mode"
      }
    >
      <IconButton
        onClick={toggleMode}
        color="inherit"
        aria-label="Toggle theme"
      >
        {mode === "light" ? (
          <DarkModeRounded />
        ) : (
          <LightModeRounded />
        )}
      </IconButton>
    </Tooltip>
  );
}