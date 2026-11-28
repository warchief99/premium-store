
"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Pagination,
  Stack,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";

import { ShoppingBagOutlined } from "@mui/icons-material";

import ProductCard from "@/components/products/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";

import ProductFilters, {
  type ProductFiltersValue,
  type SortOption,
} from "@/components/products/ProductFilters";

import { useGetProductsQuery } from "@/services/productsApi";
import { useGetCategoriesQuery } from "@/services/categoriesApi";

const PAGE_SIZE = 12;

const DEFAULT_FILTERS: ProductFiltersValue = {
  search: "",
  category: "all",
  brand: "all",
  priceRange: [0, 2000],
  inStock: false,
  discounted: false,
  minRating: 0,
};

const DEFAULT_SORT: SortOption = "newest";

const SORT_OPTIONS: SortOption[] = [
  "newest",
  "popular",
  "cheapest",
  "mostExpensive",
  "soldCount",
  "specialOffer"
];

function getNumberParam(
  params: URLSearchParams,
  key: string,
  fallback: number
) {
  const value = params.get(key);

  if (value === null || value.trim() === "") {
    return fallback;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : fallback;
}

function getFiltersFromParams(
  params: URLSearchParams
): ProductFiltersValue {
  const minPrice = Math.max(
    0,
    getNumberParam(params, "minPrice", DEFAULT_FILTERS.priceRange[0])
  );

  const maxPrice = Math.max(
    minPrice,
    getNumberParam(params, "maxPrice", DEFAULT_FILTERS.priceRange[1])
  );

  return {
    search: params.get("q") ?? "",
    category: params.get("category") ?? "all",
    brand: params.get("brand") ?? "all",
    priceRange: [minPrice, maxPrice],
    inStock: params.get("stock") === "true",
    discounted: params.get("discount") === "true",
    minRating: Math.max(
      0,
      getNumberParam(params, "rating", 0)
    ),
  };
}

function getSortFromParams(params: URLSearchParams): SortOption {
  const value = params.get("sort");

  return SORT_OPTIONS.includes(value as SortOption)
    ? (value as SortOption)
    : DEFAULT_SORT;
}

function getPageFromParams(params: URLSearchParams) {
  return Math.max(1, Math.floor(getNumberParam(params, "page", 1)));
}

function getInitialParams(searchParams: URLSearchParams) {
  return new URLSearchParams(searchParams.toString());
}

export default function ProductsPageClient() {
  const t = useTranslations("Products");
  const locale = useLocale();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialParams = useMemo(
    () => getInitialParams(new URLSearchParams(searchParams.toString())),
    // مقدار اولیه از URL خوانده می‌شود.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [filters, setFilters] = useState<ProductFiltersValue>(() =>
    getFiltersFromParams(initialParams)
  );

  const [sort, setSort] = useState<SortOption>(() =>
    getSortFromParams(initialParams)
  );

  const [page, setPage] = useState(() =>
    getPageFromParams(initialParams)
  );

  // دریافت همه محصولات از DummyJSON
  const {
    data: productsResponse,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProductsQuery({
    page: 1,
    limit: 0,
    search: "",
    sortBy: "price",
    order: "asc",
  });

  const {
    data: categoriesResponse,
  } = useGetCategoriesQuery();

  const allProducts = productsResponse?.products ?? [];
  const categories = categoriesResponse ?? [];

  // برندها از اطلاعات واقعی API
  const brands = useMemo(() => {
    return Array.from(
      new Set(
        allProducts
          .map((product) => product.brand)
          .filter((brand): brand is string => Boolean(brand))
      )
    ).sort((a, b) => a.localeCompare(b));
  }, [allProducts]);

  // فیلتر محصولات
  const filteredProducts = useMemo(() => {
    const searchText = filters.search.trim().toLowerCase();

    return allProducts.filter((product) => {
      const matchesSearch =
        !searchText ||
        product.title.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText) ||
        product.brand?.toLowerCase().includes(searchText);

      const matchesCategory =
        filters.category === "all" ||
        product.category === filters.category;

      const matchesBrand =
        filters.brand === "all" ||
        product.brand === filters.brand;

      const matchesPrice =
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1];

      const matchesStock =
        !filters.inStock || product.stock > 0;

      const matchesDiscount =
        !filters.discounted ||
        product.discountPercentage > 0;

      const matchesRating =
        product.rating >= filters.minRating;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesStock &&
        matchesDiscount &&
        matchesRating
      );
    });
  }, [allProducts, filters]);

  // مرتب‌سازی جدا از فیلترها
  const sortedProducts = useMemo(() => {
    const result = [...filteredProducts];

    switch (sort) {
      case "newest":
        return result.sort((a, b) => b.id - a.id);

      case "popular":
        return result.sort((a, b) => b.rating - a.rating);

      case "cheapest":
        return result.sort((a, b) => a.price - b.price);

      case "mostExpensive":
        return result.sort((a, b) => b.price - a.price);

      default:
        return result;
    }
  }, [filteredProducts, sort]);

  // صفحه‌بندی سمت کلاینت
  const totalProducts = sortedProducts.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalProducts / PAGE_SIZE)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedProducts = sortedProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const formatNumber = (value: number) =>
    new Intl.NumberFormat(
      locale === "fa" ? "fa-IR" : "en-US"
    ).format(value);

  // ذخیره فیلترها، مرتب‌سازی و صفحه در URL
  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.search.trim()) {
      params.set("q", filters.search.trim());
    }

    if (filters.category !== "all") {
      params.set("category", filters.category);
    }

    if (filters.brand !== "all") {
      params.set("brand", filters.brand);
    }

    if (filters.priceRange[0] !== DEFAULT_FILTERS.priceRange[0]) {
      params.set("minPrice", String(filters.priceRange[0]));
    }

    if (filters.priceRange[1] !== DEFAULT_FILTERS.priceRange[1]) {
      params.set("maxPrice", String(filters.priceRange[1]));
    }

    if (filters.inStock) {
      params.set("stock", "true");
    }

    if (filters.discounted) {
      params.set("discount", "true");
    }

    if (filters.minRating > 0) {
      params.set("rating", String(filters.minRating));
    }

    if (sort !== DEFAULT_SORT) {
      params.set("sort", sort);
    }

    if (safePage > 1) {
      params.set("page", String(safePage));
    }

    const queryString = params.toString();

    const nextUrl = queryString
      ? `${pathname}?${queryString}`
      : pathname;

    const currentUrl = `${pathname}${
      searchParams.toString()
        ? `?${searchParams.toString()}`
        : ""
    }`;

    if (nextUrl !== currentUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  }, [
    filters,
    sort,
    safePage,
    pathname,
    router,
    searchParams,
  ]);

  // پشتیبانی از Back و Forward مرورگر
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);

      setFilters(getFiltersFromParams(params));
      setSort(getSortFromParams(params));
      setPage(getPageFromParams(params));
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const handleFilterChange = (
    nextFilters: ProductFiltersValue
  ) => {
    setFilters(nextFilters);
    setPage(1);
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSort(nextSort);
    setPage(1);
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSort(DEFAULT_SORT);
    setPage(1);
  };

  const handlePageChange = (
    _event: ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const hasFilters =
    filters.search.trim() !== "" ||
    filters.category !== "all" ||
    filters.brand !== "all" ||
    filters.priceRange[0] > DEFAULT_FILTERS.priceRange[0] ||
    filters.priceRange[1] < DEFAULT_FILTERS.priceRange[1] ||
    filters.inStock ||
    filters.discounted ||
    filters.minRating > 0;

  const selectedCategoryName = categories.find(
    (category) => category.slug === filters.category
  )?.name;

  return (
    <Box
      sx={{
        minHeight: "70vh",
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="xl">
        {/*  title page */}
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Stack
            direction="row"
            sx={{
              gap: 1.5,
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2.5,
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
                  mb: 1,
                  fontWeight: 900,
                  fontSize: { xs: 24, md: 34 },
                }}
              >
                {t("title")}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {t("description")}
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {/* filters */}
          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <ProductFilters
              value={filters}
              sort={sort}
              categories={categories}
              brands={brands}
              onChange={handleFilterChange}
              onSortChange={handleSortChange}
              onClear={clearFilters}
            />
          </Grid>

          {/* products */}
          <Grid size={{ xs: 12, md: 8, lg: 9 }}>
            {/*  sort */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              sx={{
                gap: 1.5,
                mb: 2.5,
                alignItems: {
                  xs: "stretch",
                  sm: "center",
                },
                justifyContent: "space-between",
              }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontWeight: 600 }}
              >
                {t("resultsCount", {
                  count: formatNumber(totalProducts),
                })}
              </Typography>

              <Stack
                direction="row"
                sx={{
                  gap: 1,
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ whiteSpace: "nowrap" }}
                >
                  {t("sort")}:
                </Typography>
                  <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={sort}
                  size="small"
                  sx={{borderRadius:3}}
                  onChange={(event) =>
                    handleSortChange(
                      event.target.value as SortOption
                    )
                  }
                >
                  <MenuItem  value="newest">{t("newest")}</MenuItem >
                  <MenuItem  value="popular">{t("popular")}</MenuItem >
                  <MenuItem  value="cheapest">{t("cheapest")}</MenuItem >
                  <MenuItem  value="mostExpensive">
                    {t("mostExpensive")}
                  </MenuItem >
                  <MenuItem  value="soldCount">{t("soldCount")}</MenuItem >

                </Select>
              </Stack>
            </Stack>

            {/*  active filter */}
            {hasFilters && (
              <Stack
                direction="row"
                sx={{
                  gap: 1,
                  flexWrap: "wrap",
                  alignItems: "center",
                  mb: 2.5,
                }}
              >
                {filters.search.trim() !== "" && (
                  <Chip
                    label={filters.search}
                    variant="outlined"
                    onDelete={() =>
                      handleFilterChange({
                        ...filters,
                        search: "",
                      })
                    }
                  />
                )}

                {filters.category !== "all" && (
                  <Chip
                    label={selectedCategoryName ?? filters.category}
                    onDelete={() =>
                      handleFilterChange({
                        ...filters,
                        category: "all",
                      })
                    }
                  />
                )}

                {filters.brand !== "all" && (
                  <Chip
                    label={filters.brand}
                    onDelete={() =>
                      handleFilterChange({
                        ...filters,
                        brand: "all",
                      })
                    }
                  />
                )}

                {filters.inStock && (
                  <Chip
                    label={t("onlyAvailable")}
                    onDelete={() =>
                      handleFilterChange({
                        ...filters,
                        inStock: false,
                      })
                    }
                  />
                )}

                {filters.discounted && (
                  <Chip
                    label={t("onlyDiscounted")}
                    onDelete={() =>
                      handleFilterChange({
                        ...filters,
                        discounted: false,
                      })
                    }
                  />
                )}

                {filters.minRating > 0 && (
                  <Chip
                    label={`${filters.minRating}+`}
                    onDelete={() =>
                      handleFilterChange({
                        ...filters,
                        minRating: 0,
                      })
                    }
                  />
                )}

                {(filters.priceRange[0] > 0 ||
                  filters.priceRange[1] < 2000) && (
                  <Chip
                    label={`${filters.priceRange[0]} - ${filters.priceRange[1]}`}
                    onDelete={() =>
                      handleFilterChange({
                        ...filters,
                        priceRange: [0, 2000],
                      })
                    }
                  />
                )}

                <Button
                  size="small"
                  onClick={clearFilters}
                  sx={{ fontWeight: 700 }}
                >
                  {t("clearFilters")}
                </Button>
              </Stack>
            )}

            {/* Skeleton */}
            {(isLoading || isFetching) && (
              <Grid
                container
                spacing={{ xs: 1.5, sm: 2, md: 2.5 }}
              >
                {Array.from({ length: 12 }).map((_, index) => (
                  <Grid
                    key={`product-skeleton-${index}`}
                    size={{
                      xs: 12,
                      sm: 6,
                      lg: 4,
                      xl: 3,
                    }}
                  >
                    <ProductCardSkeleton />
                  </Grid>
                ))}
              </Grid>
            )}

            {/* error */}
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
                sx={{ borderRadius: 3, mb: 3 }}
              >
                {t("loadError")}
              </Alert>
            )}

            {/*  products */}
            {!isFetching && !isError && paginatedProducts.length > 0 && (
              <>
                <Grid
                  container
                  spacing={{ xs: 1.5, sm: 2, md: 2.5 }}
                >
                  {paginatedProducts.map((product) => (
                    <Grid
                      key={product.id}
                      size={{
                        xs: 12,
                        sm: 6,
                        lg: 4,
                        xl: 3,
                      }}
                    >
                      <ProductCard product={product} />
                    </Grid>
                  ))}
                </Grid>

                {totalPages > 1 && (
                  <Stack
                    sx={{
                      mt: 5,
                      alignItems: "center",
                    }}
                  >
                    <Pagination
                      count={totalPages}
                      page={safePage}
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

            {/* حالت بدون محصول */}
            {!isFetching &&
              !isError &&
              paginatedProducts.length === 0 && (
                <Box
                  sx={{
                    textAlign: "center",
                    py: 8,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      mb: 1,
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
                    sx={{ borderRadius: 2 }}
                  >
                    {t("clearFilters")}
                  </Button>
                </Box>
              )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
