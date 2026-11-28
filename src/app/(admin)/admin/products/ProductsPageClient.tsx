"use client";

import { useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Chip,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SearchOutlined from "@mui/icons-material/SearchOutlined";
import AddOutlined from "@mui/icons-material/AddOutlined";
import RefreshOutlined from "@mui/icons-material/RefreshOutlined";

import DynamicTable, {
  type DynamicTableColumn,
} from "@/components/common/DynamicTable";
import { useLocale, useTranslations } from "next-intl";

import { useGetProductsQuery } from "@/services/productsApi";

type Product = {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
};

export default function ProductsPageClient() {
  const t = useTranslations("productsPage");
  const locale = useLocale();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProductsQuery({
    page: page + 1,
    limit: rowsPerPage,
    search,
  });

  const products: Product[] = data?.products ?? [];
  const total = data?.total ?? 0;

  const columns: DynamicTableColumn<Product>[] = [
    {
      id: "id",
      label: t('id'),
      width: 75,
      align: "center",
    },
    {
      id: "product",
      label: t('product'),
      render: (product) => (
        <Stack direction="row" sx={{alignItems:"center",gap:1.5}}>
          <Avatar
            src={product.thumbnail}
            variant="rounded"
            sx={{ width: 44, height: 44, bgcolor: "action.hover" }}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{fontWeight:700,fontSize:13}}>
              {product.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {product.category}
            </Typography>
          </Box>
        </Stack>
      ),
    },
    {
      id: "price",
      label: t('price'),
      render: (product) => `$${product.price.toLocaleString("en-US")}`,
    },
    {
      id: "rating",
      label: t('rating'),
      align: "center",
      render: (product) => `⭐ ${product.rating}`,
    },
    {
      id: "stock",
      label: t('stock'),
      align: "center",
      render: (product) => (
        <Chip
          size="small"
          label={product.stock > 0 ? `${product.stock} ${t('number')}` : t('outOfStock')}
          color={product.stock > 0 ? "success" : "error"}
          variant="outlined"
        />
      ),
    },
  ];

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{justifyContent:"space-between",
        alignItems:{ xs: "stretch", sm: "center" },
        gap:2}}
      >
        <Box>
          <Typography variant="h5" sx={{fontWeight:800}}>
           {t('title')}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{mt:0.7}}>
           {t('description')}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddOutlined />}
          disabled
        >
         {t('addProduct')}
        </Button>
      </Stack>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{gap:1.5,justifyContent:"space-between"}}
      >
        <TextField
          size="small"
          placeholder={t('searchPlaceholder')}
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
          }}
          sx={{ width: { xs: "100%", sm: 320 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlined fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          variant="outlined"
          color="inherit"
          startIcon={<RefreshOutlined />}
          onClick={() => refetch()}
        >
         {t('refresh')}
        </Button>
      </Stack>

      {isError ? (
        <Box sx={{textAlign:"center" ,py:6}}>
          <Typography color="error">
           {t('loadError')}
          </Typography>
          <Button onClick={() => refetch()} sx={{ mt: 1 }}>
           {t('retry')}
          </Button>
        </Box>
      ) : (
        <DynamicTable<Product>
          columns={columns}
          rows={products}
          getRowId={(product) => product.id}
          loading={isLoading || isFetching}
          page={page}
          rowsPerPage={rowsPerPage}
          totalCount={total}
          onPageChange={setPage}
          onRowsPerPageChange={(value) => {
            setRowsPerPage(value);
            setPage(0);
          }}
          emptyMessage={t('noProducts')}
        />
      )}
    </Stack>
  );
}