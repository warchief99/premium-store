
"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import ArrowBackOutlined from "@mui/icons-material/ArrowBackOutlined";

export default function TermsPage() {
  const t = useTranslations("termsPage");

  const sections = [
    "account",
    "orders",
    "payment",
    "delivery",
    "returns",
    "responsibility",
  ] as const;

  return (
    <Box sx={{ bgcolor: "background.default", py: 5, minHeight: "70vh" }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
          }}
        >
          <Stack
            direction="row"
            sx={{
            alignItems:"center",
            justifyContent:"space-between",
             mb: 3 }}
          >
            <Typography variant="h5" sx={{fontWeight:800}}>
              {t("title")}
            </Typography>
          </Stack>

          <Typography color="text.secondary" sx={{ mb: 4, lineHeight: 2 }}>
            {t("intro")}
          </Typography>

          <Stack spacing={3}>
            {sections.map((section, index) => (
              <Box key={section}>
                <Typography variant="h6" sx={{fontWeight:700, mb: 1 }}>
                  {index + 1}. {t(`sections.${section}.title`)}
                </Typography>

                <Typography color="text.secondary" sx={{ lineHeight: 2.2 }}>
                  {t(`sections.${section}.content`)}
                </Typography>
              </Box>
            ))}
          </Stack>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ mt: 4,display:"block" }}
          >
            {t("lastUpdated")}
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
