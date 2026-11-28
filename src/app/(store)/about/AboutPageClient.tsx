"use client";

import { useTranslations } from "next-intl";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Chip,
  Button,
} from "@mui/material";

import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import LocalShippingOutlined from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlined from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlined from "@mui/icons-material/SupportAgentOutlined";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import FavoriteBorderRounded from "@mui/icons-material/FavoriteBorderRounded";

import Link from "next/link";

const benefits = [
  {
    icon: ShoppingBagOutlined,
    title: "benefits.variety.title",
    description: "benefits.variety.description",
  },
  {
    icon: VerifiedOutlined,
    title: "benefits.quality.title",
    description: "benefits.quality.description",
  },
  {
    icon: LocalShippingOutlined,
    title: "benefits.delivery.title",
    description: "benefits.delivery.description",
  },
  {
    icon: SupportAgentOutlined,
    title: "benefits.support.title",
    description: "benefits.support.description",
  },
];

export default function AboutPageClient() {
  const t = useTranslations("aboutPage");

  return (
    <Box
      component="main"
      sx={{
        bgcolor: "background.default",
        minHeight: "70vh",
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        {/* Hero */}
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: { xs: 3, md: 4 },
            p: { xs: 3, md: 6 },
            mb: { xs: 4, md: 6 },
            color: "common.white",
            background:
              "linear-gradient(135deg, #6C4CE4 0%, #8D6CF0 55%, #B5A0FF 100%)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 280,
              height: 280,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.10)",
              top: -120,
              insetInlineEnd: -70,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 170,
              height: 170,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.2)",
              bottom: -90,
              insetInlineStart: "25%",
            }}
          />

          <Stack
            spacing={2.5}
            sx={{
              position: "relative",
              maxWidth: 680,
              zIndex: 1,
            }}
          >
            <Chip
              icon={
                <FavoriteBorderRounded
                  sx={{ color: "inherit !important" }}
                />
              }
              label={t("badge")}
              sx={{
                alignSelf: "flex-start",
                color: "common.white",
                bgcolor: "rgba(255,255,255,0.16)",
                border: "1px solid rgba(255,255,255,0.22)",
                fontWeight: 600,
              }}
            />

            <Typography
              component="h1"
              variant="h3"
              sx={{
                fontWeight: 800,
                lineHeight: 1.5,
                fontSize: { xs: 28, sm: 36, md: 44 },
              }}
            >
              {t("hero.title")}
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 15, md: 17 },
                lineHeight: 2,
                color: "rgba(255,255,255,0.88)",
                maxWidth: 600,
              }}
            >
              {t("hero.description")}
            </Typography>

            <Button
              component={Link}
              href="/products"
              variant="contained"
              endIcon={<ArrowForwardRounded />}
              sx={{
                alignSelf: "flex-start",
                mt: 1,
                bgcolor: "common.white",
                color: "#6C4CE4",
                fontWeight: 700,
                borderRadius: 2,
                px: 3,
                py: 1.2,
                "&:hover": {
                  bgcolor: "#F4F0FF",
                },
              }}
            >
              {t("hero.button")}
            </Button>
          </Stack>
        </Paper>

        {/* Intro */}
        <Box sx={{ mb: { xs: 4, md: 6 } }}>
          <Typography
            component="h2"
            variant="h5"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: 22, md: 28 },
            }}
          >
            {t("story.title")}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              maxWidth: 900,
              lineHeight: 2.2,
              fontSize: { xs: 14, md: 16 },
            }}
          >
            {t("story.description")}
          </Typography>
        </Box>

        {/* Statistics */}
        <Grid container spacing={2} sx={{ mb: { xs: 5, md: 7 } }}>
          {[
            { value: t("stats.products"), label: t("stats.productsLabel") },
            { value: t("stats.customers"), label: t("stats.customersLabel") },
            { value: t("stats.support"), label: t("stats.supportLabel") },
          ].map((item) => (
            <Grid key={item.label} size={{ xs: 12, sm: 4 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, md: 3.5 },
                  textAlign: "center",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  height: "100%",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    color: "primary.main",
                    mb: 1,
                  }}
                >
                  {item.value}
                </Typography>

                <Typography color="text.secondary" fontSize={14}>
                  {item.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Benefits */}
        <Box sx={{ mb: { xs: 5, md: 7 } }}>
          <Typography
            component="h2"
            variant="h5"
            sx={{
              fontWeight: 800,
              mb: 1.5,
              fontSize: { xs: 22, md: 28 },
            }}
          >
            {t("benefits.title")}
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 2 }}>
            {t("benefits.subtitle")}
          </Typography>

          <Grid container spacing={2}>
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <Grid
                  key={benefit.title}
                  size={{ xs: 12, sm: 6, md: 3 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: "100%",
                      borderRadius: 3,
                      border: "1px solid",
                      borderColor: "divider",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        borderColor: "primary.main",
                        transform: "translateY(-4px)",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 2.5,
                        display: "grid",
                        placeItems: "center",
                        bgcolor: "action.hover",
                        color: "primary.main",
                        mb: 2,
                      }}
                    >
                      <Icon sx={{ fontSize: 28 }} />
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 700,
                        mb: 1,
                      }}
                    >
                      {t(benefit.title)}
                    </Typography>

                    <Typography
                      color="text.secondary"
                      fontSize={14}
                      lineHeight={2}
                    >
                      {t(benefit.description)}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* Mission */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            p: { xs: 3, md: 4 },
            bgcolor: "action.hover",
            mb: { xs: 4, md: 6 },
          }}
        >
          <Typography
            component="h2"
            variant="h5"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: 22, md: 28 },
            }}
          >
            {t("mission.title")}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ lineHeight: 2.2, maxWidth: 900 }}
          >
            {t("mission.description")}
          </Typography>
        </Paper>

        {/* CTA */}
        <Box
          sx={{
            textAlign: "center",
            py: { xs: 2, md: 4 },
          }}
        >
          <Typography
            component="h2"
            variant="h5"
            sx={{
              fontWeight: 800,
              mb: 1.5,
              fontSize: { xs: 22, md: 28 },
            }}
          >
            {t("cta.title")}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 3, lineHeight: 2 }}
          >
            {t("cta.description")}
          </Typography>

          <Button
            component={Link}
            href="/products"
            variant="contained"
            endIcon={<ArrowForwardRounded />}
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1.3,
              fontWeight: 700,
            }}
          >
            {t("cta.button")}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}