import MainLayout from "@/components/layout/MainLayout";

import {
  Container,
  Box,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import { getTranslations } from "next-intl/server";

import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BenefitsSection from "@/components/home/BenefitsSection";

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  return (
    <MainLayout>
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #F0EDFF 0%, #F9F7FF 55%, #FFF3EF 100%)",
          color: "#20212A",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              py: { xs: 9, md: 15 },
              textAlign: "center",
              maxWidth: 850,
              mx: "auto",
            }}
          >
            <Typography
              component="span"
              sx={{
                display: "inline-block",
                px: 2,
                py: 0.8,
                borderRadius: 10,
                bgcolor: "rgba(103,80,232,.10)",
                color: "#6750E8",
                fontWeight: 800,
                fontSize: 13,
                mb: 3,
              }}
            >
              NOVA ONLINE STORE
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: 34, sm: 46, md: 64 },
                lineHeight: 1.4,
                fontWeight: 900,
              }}
            >
              {t("heroTitle")}
            </Typography>

            <Typography
              sx={{
                mt: 3,
                color: "#777987",
                fontSize: { xs: 15, md: 18 },
                lineHeight: 2,
                maxWidth: 620,
                mx: "auto",
              }}
            >
              {t("heroDescription")}
            </Typography>

            <Stack
              direction="row"
              sx={{ mt: 4, justifyContent:"center" }}
            >
              <Button
                variant="contained"
                size="large"
                href="/products"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                }}
              >
                {t("shopNow")}
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <BenefitsSection />

      <CategorySection />

      <FeaturedProducts />

      <Container maxWidth="xl">
        <Box
          sx={{
            mb: 8,
            p: { xs: 3, md: 6 },
            borderRadius: 5,
            background:
              "linear-gradient(120deg, #6750E8, #927FF2)",
            color: "#FFFFFF",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h4"
            sx={{ fontSize: { xs: 24, md: 34 },fontWeight:900 }}
          >
            {t("newsletter")}
          </Typography>

          <Typography sx={{ mt: 2, opacity: 0.85 }}>
            {t("newsletterDescription")}
          </Typography>
        </Box>
      </Container>
    </MainLayout>
  );
}