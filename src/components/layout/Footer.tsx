
"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import {
  Box,
  Container,
  Typography,
  Grid,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";

import {
  Instagram,
  Telegram,
  Facebook,
  StorefrontRounded,
} from "@mui/icons-material";

export default function Footer() {
  const t = useTranslations("Footer");
  const common = useTranslations("Common");

  return (
    <Box
      component="footer"
      sx={{
        mt: 10,
        bgcolor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="xl" sx={{ py: 7 }}>
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack direction="row" spacing={1} sx={{alignItems:"center"}}>
              <StorefrontRounded
                color="primary"
                sx={{ fontSize: 32 }}
              />
              <Typography variant="h5" sx={{fontWeight:900}}>
                NOVA
              </Typography>
            </Stack>

            <Typography
              color="text.secondary"
              sx={{ mt: 2, maxWidth: 330, lineHeight: 2 }}
            >
              {t("description")}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <IconButton aria-label="Instagram">
                <Instagram />
              </IconButton>
              <IconButton aria-label="Telegram">
                <Telegram />
              </IconButton>
              <IconButton aria-label="Facebook">
                <Facebook />
              </IconButton>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, md: 4 }}>
            <Typography sx={{ mb: 2,fontWeight:800}}>
              {t("quickLinks")}
            </Typography>

            <Stack spacing={1.5}>
              <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
                {common("home")}
              </Link>
              <Link href="/products" style={{ textDecoration: "none", color: "inherit" }}>
                {common("products")}
              </Link>
              <Link href="/categories" style={{ textDecoration: "none", color: "inherit" }}>
                {common("categories")}
              </Link>
              <Link href="/about" style={{ textDecoration: "none", color: "inherit" }}>
                {common("about")}
              </Link>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, md: 4 }}>
            <Typography sx={{ mb: 2,fontWeight:800 }}>
              {t("customerService")}
            </Typography>

            <Stack spacing={1.5}>
              <Link href="/contact" style={{ textDecoration: "none", color: "inherit" }}>
                {common("contact")}
              </Link>
              <Link href="/profile" style={{ textDecoration: "none", color: "inherit" }}>
                {common("profile")}
              </Link>
              <Link href="/cart" style={{ textDecoration: "none", color: "inherit" }}>
                {common("cart")}
              </Link>
              <Link href="/terms" style={{ textDecoration: "none", color: "inherit" }}>
                {common("terms")}
              </Link> 
              <Link href="/privacy" style={{ textDecoration: "none", color: "inherit" }}>
                {common("privacy")}
              </Link>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography
          color="text.secondary"
          variant="body2"
          sx={{textAlign:"center"}}
        >
          © {new Date().getFullYear()} NOVA. {t("copyright")}
        </Typography>
      </Container>
    </Box>
  );
}
