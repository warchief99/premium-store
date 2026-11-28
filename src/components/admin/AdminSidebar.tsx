"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
} from "@mui/material";

import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import PeopleAltOutlined from "@mui/icons-material/PeopleAltOutlined";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";

type Props = {
  onNavigate?: () => void;
};

export default function AdminSidebar({ onNavigate }: Props) {
  const pathname = usePathname();
  const t = useTranslations("Admin");

  const menuItems = [
    {
      title: t("dashboard"),
      path: "/admin",
      icon: <DashboardOutlined />,
    },
    {
      title: t("users"),
      path: "/admin/users",
      icon: <PeopleAltOutlined />,
    },
    {
      title: t("products"),
      path: "/admin/products",
      icon: <Inventory2Outlined />,
    },
    {
      title: t("orders"),
      path: "/admin/orders",
      icon: <ShoppingBagOutlined />,
    },
    {
      title: t("settings"),
      path: "/admin/settings",
      icon: <SettingsOutlined />,
    },
  ];

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
      {/* Logo */}
      <Box sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2,
              bgcolor: "primary.main",
              color: "#fff",
              display: "grid",
              placeItems: "center",
            }}
          >
            <StorefrontOutlined />
          </Box>

          <Box>
            <Typography sx={{fontSize:19,fontWeight:800}}>
              NOVA
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {t("panel")}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider />

      {/* Navigation */}
      <Box sx={{ px: 2, py: 2, flex: 1 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{fontWeight:700, px: 1.5, mb: 1, display: "block" }}
        >
          {t("menu")}
        </Typography>

        <List disablePadding sx={{ display: "grid", gap: 0.5 }}>
          {menuItems.map((item) => {
            const active =
              item.path === "/admin"
                ? pathname === item.path
                : pathname === item.path ||
                  pathname.startsWith(`${item.path}/`);

            return (
              <ListItemButton
                key={item.path}
                component={Link}
                href={item.path}
                onClick={onNavigate}
                selected={active}
                sx={{
                  borderRadius: 2,
                  minHeight: 46,
                  color: active ? "primary.main" : "text.secondary",
                  "&.Mui-selected": {
                    bgcolor: "action.selected",
                    color: "primary.main",
                    "&:hover": {
                      bgcolor: "action.selected",
                    },
                  },
                  "&:hover": {
                    bgcolor: "action.hover",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 38,
                    color: "inherit",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.title}
                  slotProps={{
                        primary: {
                        sx: {
                            fontSize: 14,
                            fontWeight: active ? 700 : 500,
                        },
                        },
                    }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Divider />

      {/* Admin Profile */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Avatar sx={{ bgcolor: "primary.main" }}>A</Avatar>

        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{fontSize:13,fontWeight:700}}>
            {t("adminName")}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {t("administrator")}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}