
import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";

import {
  ArrowBackRounded,
  LocalOfferOutlined,
  ShoppingBagOutlined,
} from "@mui/icons-material";

import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function HomeHero() {
  const t = await getTranslations("HomePage");

  return (
    <Box sx={{ pt: { xs: 2, md: 3 } }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            minHeight: { xs: 300, sm: 340, md: 390 },
            borderRadius: { xs: 3, md: 4 },
            background:
              "linear-gradient(115deg, #24134f 0%, #5935a5 55%, #9674df 100%)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            px: { xs: 3, sm: 5, md: 8 },
            py: { xs: 4, md: 6 },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 260,
              height: 260,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,.08)",
              right: { xs: -100, md: "12%" },
              top: -100,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 190,
              height: 190,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,.07)",
              right: { xs: "15%", md: "38%" },
              bottom: -120,
            }}
          />

          <Stack
            direction={{ xs: "column", md: "row" }}
            sx={{ 
            alignItems:{ xs: "flex-start", md: "center" },
            justifyContent:"space-between",
            width: "100%", position: "relative", zIndex: 1 }}
            spacing={4}
          >
            <Box sx={{ maxWidth: 560 }}>
              <Stack
                direction="row"
                sx={{ 
                alignItems:"center",
                gap:1,
                mb: 2 }}
              >
                <LocalOfferOutlined />
                <Typography sx={{fontWeight:700, fontSize:13}}>
                  {t("hero.badge")}
                </Typography>
              </Stack>

              <Typography
                sx={{
                  fontWeight: 900,
                  lineHeight: 1.5,
                  fontSize: {
                    xs: 27,
                    sm: 34,
                    md: 43,
                    lg: 48,
                  },
                }}
              >
                {t("hero.title")}
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  color: "rgba(255,255,255,.8)",
                  fontSize: { xs: 13, sm: 15 },
                  lineHeight: 2,
                  maxWidth: 470,
                }}
              >
                {t("hero.description")}
              </Typography>

              <Stack
                direction="row"
                sx={{
                flexWrap:"wrap",
                gap:1.5,
                mt: 3 }}
              >
                 <Link href="/products" style={{ textDecoration: "none" }}>
                    <Button
                    variant="contained"
                    color="inherit"
                    endIcon={<ArrowBackRounded />}
                    sx={{
                        color: "#352064",
                        bgcolor: "#fff",
                        borderRadius: 2,
                        px: 2.5,
                        py: 1.2,
                        fontWeight: 800,
                        "&:hover": { bgcolor: "#f0eaff" },
                    }}
                    >
                    {t("hero.shopButton")}
                    </Button>
                </Link>
                <Link href="/products" style={{ textDecoration: "none" }}>
                    <Button
                    variant="outlined"
                    startIcon={<ShoppingBagOutlined />}
                    sx={{
                        color: "#fff",
                        borderColor: "rgba(255,255,255,.5)",
                        borderRadius: 2,
                        px: 2.5,
                        py: 1.2,
                        "&:hover": {
                        borderColor: "#fff",
                        bgcolor: "rgba(255,255,255,.08)",
                        },
                    }}
                    >
                    {t("hero.exploreButton")}
                    </Button>
                </Link>
               

               
              </Stack>
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "center",
                width: 260,
                height: 260,
                flexShrink: 0,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,.2)",
                bgcolor: "rgba(255,255,255,.1)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Typography sx={{ fontSize: 112 }}>
                🛍️
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
