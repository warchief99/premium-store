"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";

import { Box, Typography } from "@mui/material";

import {
  HomeRounded,
  CategoryRounded,
  ShoppingCartOutlined,
  PersonOutlineRounded,
} from "@mui/icons-material";

const items = [
  {
    labelFa: "خانه",
    labelEn: "Home",
    href: "/",
    icon: HomeRounded,
  },
  {
    labelFa: "دسته‌بندی",
    labelEn: "Categories",
    href: "/products",
    icon: CategoryRounded,
  },
  {
    labelFa: "سبد خرید",
    labelEn: "Cart",
    href: "/cart",
    icon: ShoppingCartOutlined,
  },
  {
    labelFa: "حساب کاربری",
    labelEn: "Account",
    href: "/login",
    icon: PersonOutlineRounded,
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const locale = useLocale();

  const isFa = locale === "fa";

  const isActive = (href: string) => {
    const normalizedPath = pathname.replace(/^\/(fa|en)/, "") || "/";

    if (href === "/") {
      return normalizedPath === "/";
    }

    return (
      normalizedPath === href ||
      normalizedPath.startsWith(`${href}/`)
    );
  };

  return (
    <Box
      component="nav"
      sx={{
        display: { xs: "flex", md: "none" },
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        bgcolor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);

        return (
          <Box
            key={item.href}
            component={Link}
            href={item.href}
            sx={{
              flex: 1,
              minWidth: 0,
              minHeight: 64,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.4,
              textDecoration: "none",
              color: active ? "primary.main" : "text.secondary",
              transition: "color .2s",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {active && (
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  width: 28,
                  height: 3,
                  borderRadius: "0 0 5px 5px",
                  bgcolor: "primary.main",
                }}
              />
            )}

            <Icon
              sx={{
                fontSize: 24,
              }}
            />

            <Typography
              sx={{
                fontSize: 10,
                fontWeight: active ? 800 : 500,
                whiteSpace: "nowrap",
              }}
            >
              {isFa ? item.labelFa : item.labelEn}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}