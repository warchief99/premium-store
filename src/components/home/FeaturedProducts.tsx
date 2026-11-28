import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Stack,
} from "@mui/material";

import { ArrowForwardRounded } from "@mui/icons-material";

import { getTranslations } from "next-intl/server";

import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";

export default async function FeaturedProducts() {
  const t = await getTranslations("HomePage");
  const common = await getTranslations("Common");

  return (
    <Box sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="xl">
        <Stack
          direction="row"
          sx={{ mb: 4,justifyContent:"space-between",alignItems:"flex-end" }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontSize: { xs: 24, md: 32 },fontWeight:900 }}
            >
              {t("featuredProducts")}
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {t("featuredDescription")}
            </Typography>
          </Box>

          <Button
            href="/products"
            endIcon={<ArrowForwardRounded />}
            sx={{ display: { xs: "none", sm: "inline-flex" } }}
          >
            {common("viewAll")}
          </Button>
        </Stack>

        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid
              key={product.id}
              size={{ xs: 12, sm: 6, md: 3 }}
            >
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}