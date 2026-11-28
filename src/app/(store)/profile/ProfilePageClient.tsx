"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { useLocale } from "next-intl";

import {
  Box,
  Drawer,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import MenuOutlined from "@mui/icons-material/MenuOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";

import ProfileSidebar from "./components/ProfileSidebar";
import ProfileHeader from "./components/ProfileHeader";
import ProfileContent from "./components/ProfileContent";

export default function ProfilePageClient({
  children,
}: {
  children: ReactNode;
}) {
  const locale = useLocale();
  const isRtl = locale === "fa";

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [open, setOpen] = useState(false);

  return (
    <Box
      dir={isRtl ? "rtl" : "ltr"}
      sx={{
        maxWidth: 1400,
        mx: "auto",
        px: { xs: 2, md: 3 },
        py: { xs: 2, md: 4 },
      }}
    >
      <ProfileHeader />

      {isMobile && (
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            mb: 2,
            border: 1,
            borderColor: "divider",
            borderRadius: 2,
          }}
          aria-label="Open profile menu"
        >
          <MenuOutlined />
        </IconButton>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "260px minmax(0, 1fr)" },
          gap: 3,
          alignItems: "start",
        }}
      >
        {!isMobile && <ProfileSidebar />}

        <ProfileContent>{children}</ProfileContent>
      </Box>

      <Drawer
        anchor={isRtl ? "right" : "left"}
        open={isMobile && open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: { width: 290, p: 2 },
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
          <IconButton onClick={() => setOpen(false)}>
            <CloseOutlined />
          </IconButton>
        </Box>

        <ProfileSidebar onNavigate={() => setOpen(false)} />
      </Drawer>
    </Box>
  );
}