import type { ReactNode } from "react";
import { Box } from "@mui/material";

import MobileBottomNav from "./MobileBottomNav";
import Header from "./Header";
import Footer from "./Footer";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <>
      <Header />

      <Box
        sx={{
          pb: {
            xs: "calc(67px + env(safe-area-inset-bottom))",
            md: 0,
          },
        }}
      >
        <Box component="main">
          {children}
        </Box>

        <Footer />
      </Box>

      <MobileBottomNav />
    </>
  );
}