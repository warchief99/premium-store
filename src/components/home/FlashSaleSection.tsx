
"use client";

import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Button,
  Chip,
  Skeleton,
} from "@mui/material";

import {
  LocalFireDepartmentOutlined,
  ArrowBackRounded,
  ArrowForwardRounded,
} from "@mui/icons-material";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

import ProductCard from "@/components/products/ProductCard";
import { useGetProductsQuery } from "@/services/productsApi";

export default function FlashSaleSection() {
  const t = useTranslations("HomePage");
  const locale = useLocale();

  const isFa = locale === "fa";
  const direction = isFa ? "rtl" : "ltr";

  const { data, isLoading, isError } = useGetProductsQuery({
    limit: 4,
    skip: 0,
    sortBy: "specialOffer",
    order: "desc",
  });

  const products = data?.products ?? [];

  const ArrowIcon = isFa ? ArrowBackRounded : ArrowForwardRounded;

  return (
    <Box
      sx={{
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            p: { xs: 2, sm: 2.5, md: 3 },
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            boxShadow: "0 4px 24px rgba(0,0,0,0.035)",
          }}
        >
          <Stack
            direction="row"
            sx={{
            mb: 3,
            gap:2,
            alignItems:"center",
            justifyContent:"space-between",
            }}
          >
            <Stack
              direction="row"
              sx={{
              alignItems:"center",
              gap:1.5
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2,
                  color: "#EF4056",
                  bgcolor: "rgba(239,64,86,0.10)",
                }}
              >
                <LocalFireDepartmentOutlined sx={{ fontSize: 26 }} />
              </Box>

              <Box>
                <Stack
                  direction="row"
                  sx={{
                  alignItems:"center",
                  gap:1,
                  flexWrap:"wrap",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 900,
                      fontSize: { xs: 16, sm: 21 },
                    }}
                  >
                    {t("flashSale.title")}
                  </Typography>

                  <Chip
                    label={isFa ? "پیشنهاد ویژه" : "Special offer"}
                    size="small"
                    sx={{
                      height: 23,
                      color: "#EF4056",
                      bgcolor: "rgba(239,64,86,0.10)",
                      fontSize: 10,
                      fontWeight: 800,
                    }}
                  />
                </Stack>

                <Typography
                  sx={{
                    mt: 0.5,
                    color: "text.secondary",
                    fontSize: { xs: 11, sm: 13 },
                  }}
                >
                  {t("flashSale.description")}
                </Typography>
              </Box>
            </Stack>

            <Link
              href="/products?sort=specialOffer"
              style={{ textDecoration: "none", flexShrink: 0 }}
            >
              <Button
                variant="outlined"
                color="error"
                size="small"
                endIcon={<ArrowIcon />}
                sx={{
                  borderRadius: 2,
                  fontSize: { xs: 10, sm: 12 },
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  minWidth: 0,
                }}
              >
                {t("flashSale.viewAll")}
              </Button>
            </Link>
          </Stack>

          {isError ? (
            <Typography color="error" sx={{textAlign:"center", py:4}}>
              {isFa
                ? "دریافت محصولات با خطا مواجه شد."
                : "Failed to load products."}
            </Typography>
          ) : (
            <Grid container spacing={{ xs: 1.5, sm: 2, md: 2.5 }}>
              {isLoading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <Grid
                      key={index}
                      size={{ xs: 6, sm: 4, md: 3 }}
                    >
                      <Skeleton
                        variant="rounded"
                        height={180}
                      />
                      <Skeleton width="80%" />
                      <Skeleton width="55%" />
                    </Grid>
                  ))
                : products.map((product) => (
                    <Grid
                      key={product.id}
                      size={{ xs: 6, sm: 4, md: 3 }}
                    >
                      <ProductCard product={product} />
                    </Grid>
                  ))}
            </Grid>
          )}
        </Box>
      </Container>
    </Box>
  );
}
