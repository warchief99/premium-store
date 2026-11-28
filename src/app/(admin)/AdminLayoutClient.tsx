"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import {
  Box,
  Drawer,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

type Props = {
  children: ReactNode;
};

const SIDEBAR_WIDTH = 260;

export default function AdminLayoutClient({ children }: Props) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebar = (
    <AdminSidebar onNavigate={() => setMobileOpen(false)} />
  );

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      {/* Desktop Sidebar */}
      {isDesktop && (
        <Box
          sx={{
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            borderInlineEnd: 1,
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              width: SIDEBAR_WIDTH,
              height: "100vh",
              position: "fixed",
              top: 0,
              insetInlineStart: 0,
              overflowY: "auto",
            }}
          >
            {sidebar}
          </Box>
        </Box>
      )}

      {/* Mobile Sidebar */}
      {!isDesktop && (
        <Drawer
          anchor={theme.direction === "rtl" ? "right" : "left"}
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          slotProps={{
            paper: {
              sx: {
                width: 260,
              },
            },
          }}
        >
          {sidebar}
        </Drawer>
      )}

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <AdminHeader onMenuClick={() => setMobileOpen(true)} />

        <Box
          component="main"
          sx={{
            flex: 1,
            p: { xs: 2, sm: 3, md: 4 },
            width: "100%",
            maxWidth: 1800,
            mx: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}