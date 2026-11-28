
"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  MenuItem,
  Stack,
  Paper,
  Grid,
  Button,
  Pagination,
  CircularProgress,
  Alert,
} from "@mui/material";

import {
  SearchRounded,
  TuneRounded,
  ShoppingBagOutlined,
} from "@mui/icons-material";

import ProductCard from "@/components/products/ProductCard";

import {
  useGetProductsQuery,
  type ProductSortFields,
} from "@/services/productsApi";

import { useGetCategoriesQuery } from "@/services/categoriesApi";

type SortOption =
  | "newest"
  | "popular"
  | "cheapest"
  | "mostExpensive";

const PAGE_SIZE = 12;

export default function ProductsPageClient() {
  const t = useTranslations("Products");
  const locale = useLocale();

  // Search
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Category
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Sort
  const [sort, setSort] = useState<SortOption>("newest");

  // Pagination
  const [page, setPage] = useState(1);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Sort mapping
  const sortConfig: Record<
    SortOption,
    {
      sortBy: ProductSortFields;
      order: "asc" | "desc";
    }
  > = {
    newest: {
      sortBy: "id",
      order: "desc",
    },
    popular: {
      sortBy: "rating",
      order: "desc",
    },
    cheapest: {
      sortBy: "price",
      order: "asc",
    },
    mostExpensive: {
      sortBy: "price",
      order: "desc",
    },
  };

  // Products API
  const {
    data: productsResponse,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProductsQuery({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch,
    sortBy: sortConfig[sort].sortBy,
    order: sortConfig[sort].order,
    category:
      selectedCategory !== "all"
        ? selectedCategory
        : undefined,
  });

  // Categories API
  const {
    data: categoriesResponse,
    isLoading: categoriesLoading,
  } = useGetCategoriesQuery();

  // API response
  const products = productsResponse?.products ?? [];

  const totalProducts = productsResponse?.total ?? 0;

  const totalPages = Math.max(
    1,
    Math.ceil(totalProducts / PAGE_SIZE)
  );

  const categories = categoriesResponse ?? [];

  // Format numbers
  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      locale === "fa" ? "fa-IR" : "en-US"
    ).format(price);

  // Search
  const handleSearch = (value: string) => {
    setSearch(value);
  };

  // Category
  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setPage(1);
  };

  // Sort
  const handleSortChange = (value: SortOption) => {
    setSort(value);
    setPage(1);
  };

  // Pagination
  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setSelectedCategory("all");
    setSort("newest");
    setPage(1);
  };

  const hasFilters =
    search.trim() !== "" ||
    selectedCategory !== "all" ||
    sort !== "newest";

  return (
    <Box
      sx={{
        minHeight: "70vh",
        py: { xs: 4, md: 7 },
      }}
    >
      <Container maxWidth="xl">

        {/* Page heading */}
        <Box sx={{ mb: 4 }}>
          <Stack
            direction="row"
            spacing={1.5}
            sx={{
              mb: 1,
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 3,
                display: "grid",
                placeItems: "center",
                bgcolor: "primary.main",
                color: "primary.contrastText",
                flexShrink: 0,
              }}
            >
              <ShoppingBagOutlined />
            </Box>

            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  fontSize: {
                    xs: 25,
                    md: 34,
                  },
                }}
              >
                {t("title")}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {t("description")}
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Search and filters */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, md: 2.5 },
            mb: 4,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
            bgcolor: "background.paper",
          }}
        >
          <Grid container spacing={2}>

            {/* Search */}
            <Grid size={{ xs: 12, md: 5 }}>
              <TextField
                fullWidth
                value={search}
                onChange={(event) =>
                  handleSearch(event.target.value)
                }
                placeholder={t("searchPlaceholder")}
                size="medium"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRounded color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>

            {/* Category */}
            <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
              <TextField
                select
                fullWidth
                value={selectedCategory}
                onChange={(event) =>
                  handleCategoryChange(event.target.value)
                }
                label={t("category")}
                size="medium"
                disabled={categoriesLoading}
              >
                <MenuItem value="all">
                  {t("allCategories")}
                </MenuItem>

                {categories.map((category) => (
                  <MenuItem
                    key={category.slug}
                    value={category.slug}
                  >
                    {category.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* Sort */}
            <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
              <TextField
                select
                fullWidth
                value={sort}
                onChange={(event) =>
                  handleSortChange(
                    event.target.value as SortOption
                  )
                }
                label={t("sort")}
                size="medium"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <TuneRounded color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
              >
                <MenuItem value="newest">
                  {t("newest")}
                </MenuItem>

                <MenuItem value="popular">
                  {t("popular")}
                </MenuItem>

                <MenuItem value="cheapest">
                  {t("cheapest")}
                </MenuItem>

                <MenuItem value="mostExpensive">
                  {t("mostExpensive")}
                </MenuItem>
              </TextField>
            </Grid>

          </Grid>
        </Paper>

        {/* Result summary */}
        <Stack
          direction="row"
          sx={{
            mb: 3,
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            {t("resultsCount", {
              count: formatPrice(totalProducts),
            })}
          </Typography>

          {hasFilters && (
            <Button
              size="small"
              onClick={clearFilters}
              sx={{ fontWeight: 700 }}
            >
              {t("clearFilters")}
            </Button>
          )}
        </Stack>

        {/* Loading */}
        {(isLoading || isFetching) && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              py: 5,
            }}
          >
            <CircularProgress />
          </Box>
        )}

        {/* Error */}
        {isError && !isFetching && (
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => refetch()}
              >
                {t("retry")}
              </Button>
            }
            sx={{ mb: 3, borderRadius: 3 }}
          >
            {t("loadError")}
          </Alert>
        )}

        {/* Products */}
        {!isLoading &&
          !isError &&
          products.length > 0 && (
            <>
              <Grid
                container
                spacing={{ xs: 2, md: 3 }}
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

              {/* Pagination */}
              {totalPages > 1 && (
                <Stack
                  alignItems="center"
                  sx={{ mt: 5 }}
                >
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    shape="rounded"
                    size="large"
                    siblingCount={1}
                    boundaryCount={1}
                  />
                </Stack>
              )}
            </>
          )}

        {/* Empty state */}
        {!isLoading &&
          !isFetching &&
          !isError &&
          products.length === 0 && (
            <Paper
              elevation={0}
              sx={{
                py: 8,
                px: 3,
                textAlign: "center",
                border: "1px dashed",
                borderColor: "divider",
                borderRadius: 4,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  mb: 1,
                  fontWeight: 700,
                }}
              >
                {t("noProducts")}
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mb: 3 }}
              >
                {t("noProductsDescription")}
              </Typography>

              <Button
                variant="contained"
                onClick={clearFilters}
              >
                {t("clearFilters")}
              </Button>
            </Paper>
          )}

      </Container>
    </Box>
  );
}
