import type { ReactNode } from "react";
import { Box } from "@mui/material";

export default function ProfileContent({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Box sx={{ minWidth: 0 }}>
      {children}
    </Box>
  );
}