"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import {
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from "@mui/material";

import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import FavoriteBorderOutlined from "@mui/icons-material/FavoriteBorderOutlined";
import RateReviewOutlined from "@mui/icons-material/RateReviewOutlined";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import CardGiftcardOutlined from "@mui/icons-material/CardGiftcardOutlined";
import NotificationsNoneOutlined from "@mui/icons-material/NotificationsNoneOutlined";
import HistoryOutlined from "@mui/icons-material/HistoryOutlined";
import ManageAccountsOutlined from "@mui/icons-material/ManageAccountsOutlined";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";

const menuItems = [
  { key: "activity", href: "/profile", icon: DashboardOutlined },
  { key: "orders", href: "/profile/orders", icon: ShoppingBagOutlined },
  { key: "lists", href: "/profile/lists", icon: FavoriteBorderOutlined },
  { key: "comments", href: "/profile/comments", icon: RateReviewOutlined },
  { key: "addresses", href: "/profile/addresses", icon: LocationOnOutlined },
  { key: "giftCards", href: "/profile/gift-cards", icon: CardGiftcardOutlined },
  {
    key: "messages",
    href: "/profile/messages",
    icon: NotificationsNoneOutlined,
  },
  {
    key: "recentlyViewed",
    href: "/profile/recently-viewed",
    icon: HistoryOutlined,
  },
  { key: "accountInfo", href: "/profile/account", icon: ManageAccountsOutlined },
];

export default function ProfileSidebar({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const t = useTranslations("profilePage");
  const pathname = usePathname();

  return (
    <Paper
      variant="outlined"
      sx={{ borderRadius: 3, overflow: "hidden" }}
    >
      <List disablePadding sx={{ p: 1 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/profile"
              ? pathname === "/profile"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <ListItemButton
              key={item.key}
              component={Link}
              href={item.href}
              onClick={onNavigate}
              selected={active}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                py: 1.35,
                "&.Mui-selected": {
                  bgcolor: "action.selected",
                  color: "primary.main",
                  "& .MuiListItemIcon-root": {
                    color: "primary.main",
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 38 }}>
                <Icon fontSize="small" />
              </ListItemIcon>

              <ListItemText
                primary={t(`menu.${item.key}`)}
                slotProps={{
                  primary: {
                    fontSize: 13,
                    fontWeight: active ? 700 : 500,
                  },
                }}
              />

              {item.key === "messages" && (
                <Box
                  sx={{
                    bgcolor: "error.main",
                    color: "#fff",
                    borderRadius: 10,
                    minWidth: 22,
                    height: 22,
                    display: "grid",
                    placeItems: "center",
                    fontSize: 11,
                  }}
                >
                  5
                </Box>
              )}
            </ListItemButton>
          );
        })}
      </List>

      <Divider />

      <Box sx={{ p: 1 }}>
        <Button
          fullWidth
          color="error"
          startIcon={<LogoutOutlined />}
          onClick={() => {
            // TODO: اتصال به API خروج از حساب
          }}
          sx={{ justifyContent: "flex-start", px: 2, py: 1.2 }}
        >
          {t("logout")}
        </Button>
      </Box>
    </Paper>
  );
}