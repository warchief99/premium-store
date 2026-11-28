
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
} from "@mui/material";

import { ArrowBackRounded } from "@mui/icons-material";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function PromoBanners() {
  const t = await getTranslations("HomePage");

  const banners = [
    {
      id: 1,
      title: t("promos.first.title"),
      description: t("promos.first.description"),
      button: t("promos.first.button"),
      emoji: "🎧",
      background: "linear-gradient(120deg, #dbeafe, #eff6ff)",
      color: "#1e3a8a",
    },
    {
      id: 2,
      title: t("promos.second.title"),
      description: t("promos.second.description"),
      button: t("promos.second.button"),
      emoji: "⌚",
      background: "linear-gradient(120deg, #fce7f3, #fff1f2)",
      color: "#9d174d",
    },
  ];

  return (
    <Box sx={{ py: { xs: 2, md: 3 } }}>
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          {banners.map((banner) => (
            <Grid key={banner.id} size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  minHeight: { xs: 155, sm: 180 },
                  p: { xs: 2.5, sm: 3.5 },
                  borderRadius: 3,
                  background: banner.background,
                  color: banner.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  overflow: "hidden",
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                  sx={{
                    fontWeight:900,
                    fontSize:{ xs: 17, sm: 21 } }}
                  >
                    {banner.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1,
                      fontSize: { xs: 11, sm: 13 },
                      opacity: 0.8,
                    }}
                  >
                    {banner.description}
                  </Typography>
                  <Link href="/products" style={{ textDecoration: "none" }}>

                    <Button
                        size="small"
                        endIcon={<ArrowBackRounded />}
                        sx={{
                        mt: 2,
                        px: 2,
                        bgcolor: "#fff",
                        color: banner.color,
                        borderRadius: 2,
                        fontWeight: 800,
                        "&:hover": { bgcolor: "rgba(255,255,255,.8)" },
                        }}
                    >
                        {banner.button}
                    </Button>
                  </Link>
                </Box>

                <Typography
                  sx={{
                    fontSize: { xs: 55, sm: 75, md: 90 },
                    flexShrink: 0,
                  }}
                >
                  {banner.emoji}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
