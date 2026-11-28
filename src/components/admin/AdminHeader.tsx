"use client";

import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Breadcrumbs,
  Link as MuiLink,
} from "@mui/material";

import MenuOutlined from "@mui/icons-material/MenuOutlined";
import NotificationsNoneOutlined from "@mui/icons-material/NotificationsNoneOutlined";
import HomeOutlined from "@mui/icons-material/HomeOutlined";

type Props = {
  onMenuClick: () => void;
};

export default function AdminHeader({ onMenuClick }: Props) {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Toolbar sx={{ minHeight: "72px !important", gap: 2 }}>
        <IconButton onClick={onMenuClick} edge="start">
          <MenuOutlined />
        </IconButton>

        <Box sx={{ flex: 1 }}>
          <Breadcrumbs separator="/">
            <MuiLink
              underline="hover"
              color="text.secondary"
              href="/admin"
              sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
            >
              <HomeOutlined sx={{ fontSize: 17 }} />
              <Typography variant="body2">Admin</Typography>
            </MuiLink>

            <Typography
              variant="body2"
              color="text.primary"
              fontWeight={600}
            >
              Dashboard
            </Typography>
          </Breadcrumbs>
        </Box>

        <IconButton>
          <NotificationsNoneOutlined />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}