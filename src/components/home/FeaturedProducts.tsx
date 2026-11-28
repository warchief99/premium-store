"use client";
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Stack,
} from "@mui/material";

import {
  ArrowForwardRounded,
  ArrowBackRounded,
  
} from "@mui/icons-material";

import Link from "next/link";
import { useTranslations,useLocale } from "next-intl";

import { useGetProductsQuery } from "@/services/productsApi";
import ProductCard from "@/components/products/ProductCard";

export default function FeaturedProducts() {
  const t = useTranslations("HomePage");
  const common = useTranslations("Common");
  const locale =  useLocale();

  const isFa = locale === "fa";
  const direction = isFa ? "rtl" : "ltr";

  const { data, isLoading, isError } = useGetProductsQuery({
    limit: 4,
    skip: 0,
    sortBy: "popular",
    order: "desc",
  });
  const products = data?.products ?? [];
  const ArrowIcon = isFa ? ArrowBackRounded : ArrowForwardRounded;

  return (
    <Box
      sx={{
        py: { xs: 4, sm: 5, md: 6 },
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction="row"
          sx={{alignItems:"center",justifyContent:"space-between", mb: { xs: 2.5, md: 3.5 } }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: 18, sm: 21, md: 25 },
                fontWeight: 900,
              }}
            >
              {t("featuredProducts")}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 0.5,
                fontSize: { xs: 11, sm: 13 },
              }}
            >
              {t("featuredDescription")}
            </Typography>
          </Box>
          <Link href="/products?sort=popular" style={{ textDecoration: "none" }}>
            <Button
              size="small"
              endIcon={<ArrowIcon />}
              sx={{
                fontWeight: 700,
                fontSize: { xs: 11, sm: 13 },
                whiteSpace: "nowrap",
                minWidth: "auto",
              }}
            >
              {common("viewAll")}
            </Button>
          </Link>
        </Stack>

        <Grid
          container
          spacing={{ xs: 1, sm: 1.5, md: 2 }}
        >
          {products.map((product) => (
            <Grid
              key={product.id}
              size={{
                xs: 6,
                sm: 4,
                md: 3,
              }}
            >
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
