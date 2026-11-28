
"use client";

import { IconButton, Tooltip } from "@mui/material";
import {
  DarkModeRounded,
  LightModeRounded,
} from "@mui/icons-material";

import { useThemeMode } from "@/providers/ThemeModeProvider";
import { useTranslations } from "next-intl";

export default function ThemeSwitcher() {
  const { mode, toggleMode } = useThemeMode();
  const t = useTranslations("Common");

  return (
    <Tooltip title={mode === "light" ? t("darkMode") : t("lightMode")}>
      <IconButton
        onClick={toggleMode}
        color="inherit"
        aria-label="Change theme"
        sx={{width:40,height:40}}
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
