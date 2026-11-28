"use client";

import { useTranslations } from "next-intl";
import { Avatar, Box, Paper, Stack, Typography } from "@mui/material";

export default function ProfileHeader() {
  const t = useTranslations("profilePage");

  return (
    <Paper
      variant="outlined"
      sx={{ p: 2.5, mb: 3, borderRadius: 3 }}
    >
      <Stack direction="row" sx={{ alignItems: "center" }} spacing={2}>
        <Avatar
          sx={{
            width: 58,
            height: 58,
            bgcolor: "primary.main",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          ح
        </Avatar>

        <Box flex={1}>
          <Typography sx={{fontWeight:800,fontSize:17}}>
            {t("customerName")}
          </Typography>

          <Typography color="text.secondary" sx={{mt:0.5,fontSize:13}}>
            {t("phoneNumber")}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}