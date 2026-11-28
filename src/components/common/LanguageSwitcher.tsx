"use client";

import { useLocale } from "next-intl";

import {
  Button,
  Menu,
  MenuItem,
} from "@mui/material";

import { useState } from "react";

export default function LanguageSwitcher() {
  const locale = useLocale();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const changeLanguage = (nextLocale: "fa" | "en") => {
    document.cookie = `NOVA_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;

    document.documentElement.lang = nextLocale;
    document.documentElement.dir = nextLocale === "fa" ? "rtl" : "ltr";

    window.location.reload();
  };

  return (
    <>
      <Button
        color="inherit"
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        {locale === "fa" ? "فارسی" : "English"}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem
          selected={locale === "fa"}
          onClick={() => changeLanguage("fa")}
        >
          فارسی
        </MenuItem>

        <MenuItem
          selected={locale === "en"}
          onClick={() => changeLanguage("en")}
        >
          English
        </MenuItem>
      </Menu>
    </>
  );
}