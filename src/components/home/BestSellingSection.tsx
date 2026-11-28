"use client";

import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import { ArrowForwardRounded,ArrowBackRounded  } from "@mui/icons-material";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

import ProductCard from "@/components/products/ProductCard";
import { useGetProductsQuery } from "@/services/productsApi";

export default function BestSellingSection() {
  const t = useTranslations("HomePage");
  const locale =  useLocale();
  const isFa = locale === "fa";
  const direction = isFa ? "rtl" : "ltr";

  const { data, isLoading, isError } = useGetProductsQuery({
    limit: 4,
    skip: 0,
    sortBy: "soldCount",
    order: "desc",
  });
  const products = data?.products ?? [];
  const ArrowIcon = isFa ? ArrowBackRounded : ArrowForwardRounded;

  return (
    <Box sx={{ py: { xs: 4, md: 6 } }}>
      <Container maxWidth="xl">
        <Stack
          direction="row"
          sx={{ 
          alignItems:"center",
          justifyContent:"space-between",
          mb: 3 }}
        >
          <Box>
            <Typography
            sx={{
              fontWeight:900,
              fontSize:{ xs: 19, sm: 22, md: 25 } }}
            >
              {t("bestSelling.title")}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 0.5, fontSize: { xs: 11, sm: 13 } }}
            >
              {t("bestSelling.description")}
            </Typography>
          </Box>
          <Link href="/products?sort=soldCount" style={{ textDecoration: "none" }}>
            <Button
                size="small"
                endIcon={<ArrowIcon />}
                sx={{ whiteSpace: "nowrap" }}
            >
                {t("bestSelling.viewAll")}
            </Button>
          </Link>
        </Stack>

        <Grid container spacing={{ xs: 1, sm: 1.5, md: 2 }}>
          {products.map((product) => (
            <Grid
              key={product.id}
              size={{ xs: 6, sm: 4, md: 3 }}
            >
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
