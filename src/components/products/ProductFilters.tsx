
"use client";

import {
  Box,
  Button,
  Checkbox,
  Divider,
  Drawer,
  FormControl,
  FormControlLabel,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Slider,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import {
  CloseRounded,
  SearchRounded,
  TuneRounded,
  RestartAltRounded,
} from "@mui/icons-material";

import { useTranslations } from "next-intl";
import { useState } from "react";

export type SortOption =
  | "newest"
  | "popular"
  | "cheapest"
  | "mostExpensive"
  | "soldCount";

export type ProductFiltersValue = {
  search: string;
  category: string;
  brand: string;
  priceRange: number[];
  inStock: boolean;
  discounted: boolean;
  minRating: number;
};

export type FilterCategory = {
  slug: string;
  name: string;
};

type Props = {
  value: ProductFiltersValue;
  sort: SortOption;
  categories: FilterCategory[];
  brands: string[];
  onChange: (value: ProductFiltersValue) => void;
  onSortChange: (value: SortOption) => void;
  onClear: () => void;
};

export default function ProductFilters({
  value,
  sort,
  categories,
  brands,
  onChange,
  onSortChange,
  onClear,
}: Props) {
  const t = useTranslations("Products");
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down("md"));

  const [open, setOpen] = useState(false);

  const update = (
    key: keyof ProductFiltersValue,
    nextValue: unknown
  ) => {
    onChange({
      ...value,
      [key]: nextValue,
    });
  };

  const activeCount = [
    value.search.trim() !== "",
    value.category !== "all",
    value.brand !== "all",
    value.priceRange[0] > 0 ||
      value.priceRange[1] < 2000,
    value.inStock,
    value.discounted,
    value.minRating > 0,
  ].filter(Boolean).length;

  const content = (
    <Stack sx={{gap:2.5}}>
      {/* Search */}
      <Box>
        <Typography sx={{fontWeight:800, mb: 1 }}>
          {t("searchLabel")}
        </Typography>

        <TextField
          fullWidth
          size="small"
          value={value.search}
          placeholder={t("searchPlaceholder")}
          onChange={(e) => update("search", e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Divider />

      {/* Category */}
      <Box>
        <Typography sx={{fontWeight:600, mb: 1 }}>
          {t("category")}
        </Typography>

        <FormControl fullWidth size="small">
          <Select
            value={value.category}
            onChange={(e) =>
              update("category", e.target.value)
            }
          >
            <MenuItem value="all">
              {t("allCategories")}
            </MenuItem>

            {categories.map((item) => (
              <MenuItem key={item.slug} value={item.slug}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Divider />

      {/* Brand */}
      <Box>
        <Typography sx={{ fontWeight:600, mb: 1 }}>
          {t("brand")}
        </Typography>

        <FormControl fullWidth size="small">
          <Select
            value={value.brand}
            onChange={(e) => update("brand", e.target.value)}
          >
            <MenuItem value="all">
              {t("allBrands")}
            </MenuItem>

            {brands.map((brand) => (
              <MenuItem key={brand} value={brand}>
                {brand}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Divider />

      {/* Price range */}
      <Box>
        <Typography sx={{ fontWeight:600, mb: 1 }}>
          {t("priceRange")}
        </Typography>

        <Slider
          value={value.priceRange}
          min={0}
          max={2000}
          step={10}
          onChange={(_, newValue) =>
            update("priceRange", newValue as number[])
          }
          valueLabelDisplay="auto"
        />

        <Stack direction="row" sx={{gap:1}}>
          <TextField
            size="small"
            label={t("minPrice")}
            type="number"
            value={value.priceRange[0]}
            onChange={(e) =>
              update("priceRange", [
                Math.max(0, Number(e.target.value)),
                value.priceRange[1],
              ])
            }
          />

          <TextField
            size="small"
            label={t("maxPrice")}
            type="number"
            value={value.priceRange[1]}
            onChange={(e) =>
              update("priceRange", [
                value.priceRange[0],
                Math.min(2000, Number(e.target.value)),
              ])
            }
          />
        </Stack>
      </Box>

      <Divider />

      {/* Availability */}
      <Box>
        <Typography sx={{ fontWeight:600, mb: 1 }}>
          {t("availability")}
        </Typography>

        <FormControlLabel
          control={
            <Checkbox
              checked={value.inStock}
              onChange={(e) =>
                update("inStock", e.target.checked)
              }
            />
          }
          label={t("onlyAvailable")}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={value.discounted}
              onChange={(e) =>
                update("discounted", e.target.checked)
              }
            />
          }
          label={t("onlyDiscounted")}
        />
      </Box>

      <Divider />

      {/* Rating */}
      <Box>
        <Typography sx={{ fontWeight:600, mb: 1 }}>
          {t("minimumRating")}
        </Typography>

        <FormControl fullWidth size="small">
          <Select
            value={value.minRating}
            onChange={(e) =>
              update("minRating", Number(e.target.value))
            }
          >
            <MenuItem value={0}>{t("allRatings")}</MenuItem>
            <MenuItem value={3}>3 {t("starsAndUp")}</MenuItem>
            <MenuItem value={4}>4 {t("starsAndUp")}</MenuItem>
            <MenuItem value={4.5}>4.5 {t("starsAndUp")}</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Divider />

      <Button
        fullWidth
        variant="outlined"
        color="inherit"
        startIcon={<RestartAltRounded />}
        onClick={onClear}
        sx={{ borderRadius: 2, py: 1.1 }}
      >
        {t("clearFilters")}
      </Button>
    </Stack>
  );

  return (
    <>
      {mobile ? (
        <>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<TuneRounded />}
            onClick={() => setOpen(true)}
            sx={{
              mb: 2,
              py: 1.2,
              borderRadius: 2.5,
              fontWeight: 800,
            }}
          >
            {t("filters")}
            {activeCount > 0 && ` (${activeCount})`}
          </Button>

          <Drawer
            anchor="bottom"
            open={open}
            onClose={() => setOpen(false)}
            slotProps={{
              paper: {
                sx: {
                  maxHeight: "88dvh",
                  overflowY: "auto",
                  borderRadius: "20px 20px 0 0",
                  p: 2.5,
                  pb: "calc(24px + env(safe-area-inset-bottom))",
                },
              },
            }}
          >
            <Stack
              direction="row"
              sx={{ 
                alignItems:"center",
                justifyContent:"space-between",
                mb: 2
              }}
            >
              <Typography variant="h6" sx={{fontWeight:900}}>
                {t("filters")}
              </Typography>

              <IconButton onClick={() => setOpen(false)}>
                <CloseRounded />
              </IconButton>
            </Stack>

            {content}

            <Button
              fullWidth
              variant="contained"
              onClick={() => setOpen(false)}
              sx={{ mt: 2.5, py: 1.3, borderRadius: 2.5 }}
            >
              {t("showResults")}
            </Button>
          </Drawer>
        </>
      ) : (
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            borderRadius: 2,
            position: "sticky",
            top: 90,
            maxHeight: "calc(100vh - 110px)",
            overflowY: "auto",
            overflowX:"hidden",

            scrollbarWidth: "thin",
            scrollbarColor: "transparent transparent !important",
            "&::-webkit-scrollbar": {
            width: "5px",
            },
            "&:hover": {
            scrollbarColor: "rgba(128,128,128,0.4) transparent",
            },
            "&:hover::-webkit-scrollbar": {
            width: "5px",
            },
            "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent !important",
            marginBlock: "12px",
            },
            "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(140, 140, 140, 0.13)",
            borderRadius: "10px",
            border: "1px solid transparent",
            backgroundClip: "content-box",
            transition: "background-color 0.2s ease",
            },
            "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "rgba(140, 140, 140, 0.7)",
            },
            "&::-webkit-scrollbar-corner": {
            backgroundColor: "transparent",
            },
        
          }}
        >
          <Stack
            direction="row"
            sx={{ 
            alignItems:"center",
            justifyContent:"space-between",
            mb: 2.5 
            }}
          >
            <Stack direction="row" sx={{spacing:1, alignItems:"center"}}>
              <TuneRounded color="primary" />
              <Typography sx={{fontWeight:900}}>
                {t("filters")}
              </Typography>
            </Stack>

            {activeCount > 0 && (
              <Typography variant="caption" color="text.secondary">
                {activeCount}
              </Typography>
            )}
          </Stack>

          {content}
        </Paper>
      )}
    </>
  );
}
