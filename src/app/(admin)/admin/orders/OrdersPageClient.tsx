"use client";

import { useState } from "react";

import {
  Box,
  Chip,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Button,
} from "@mui/material";

import RefreshOutlined from "@mui/icons-material/RefreshOutlined";
import { useLocale, useTranslations } from "next-intl";

import DynamicTable, {
  type DynamicTableColumn,
} from "@/components/common/DynamicTable";

type OrderStatus = "pending" | "processing" | "completed" | "cancelled";

type Order = {
  id: number;
  customer: string;
  date: string;
  items: number;
  total: number;
  status: OrderStatus;
};

const sampleOrders: Order[] = [
  {
    id: 1024,
    customer: "علی محمدی",
    date: "۱۴۰۵/۰۸/۲۵",
    items: 3,
    total: 245,
    status: "completed",
  },
  {
    id: 1025,
    customer: "سارا احمدی",
    date: "۱۴۰۵/۰۸/۲۵",
    items: 2,
    total: 180,
    status: "processing",
  },
  {
    id: 1026,
    customer: "رضا کریمی",
    date: "۱۴۰۵/۰۸/۲۴",
    items: 1,
    total: 75,
    status: "pending",
  },
  {
    id: 1027,
    customer: "مریم رضایی",
    date: "۱۴۰۵/۰۸/۲۴",
    items: 4,
    total: 320,
    status: "cancelled",
  },
  {
    id: 1028,
    customer: "امیر حسینی",
    date: "۱۴۰۵/۰۸/۲۳",
    items: 2,
    total: 150,
    status: "completed",
  },
  {
    id: 1029,
    customer: "نگار موسوی",
    date: "۱۴۰۵/۰۸/۲۳",
    items: 1,
    total: 90,
    status: "pending",
  },
];



export default function OrdersPageClient() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [status, setStatus] = useState("all");
  const t = useTranslations("ordersPage");
  const locale = useLocale();
  const isRTL = locale === "fa";

  const filteredOrders =
    status === "all"
      ? sampleOrders
      : sampleOrders.filter((order) => order.status === status);

  const visibleOrders = filteredOrders.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const statusConfig: Record<
  OrderStatus,
  { label: string; color: "success" | "warning" | "info" | "error" }
    > = {
    pending: { label: t('pending'), color: "warning" },
    processing: { label: t('processing'), color: "info" },
    completed: { label: t('completed'), color: "success" },
    cancelled: { label: t('cancelled'), color: "error" },
  };
  const columns: DynamicTableColumn<Order>[] = [
    {
      id: "id",
      label: t('orderNumber'),
      align: "center",
      render: (order) => (
        <Typography fontWeight={700}>#{order.id}</Typography>
      ),
    },
    {
      id: "customer",
      label: t('customer'),
    },
    {
      id: "date",
      label: t('date'),
    },
    {
      id: "items",
      label: t('items'),
      align: "center",
    },
    {
      id: "total",
      label: t('total'),
      render: (order) => `$${order.total.toLocaleString("en-US")}`,
    },
    {
      id: "status",
      label: t('status'),
      align: "center",
      render: (order) => (
        <Chip
          size="small"
          label={statusConfig[order.status].label}
          color={statusConfig[order.status].color}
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
          <Typography color="text.secondary" variant="body2" sx={{mt:0.7}}>
           {t('description')}
          </Typography>
        </Box>

        <Button
          variant="outlined"
          color="inherit"
          startIcon={<RefreshOutlined />}
          onClick={() => setStatus("all")}
        >
         {t('showOrders')}
        </Button>
      </Stack>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
        gap:2,
        alignItems:{ sm: "center" }}}
      >
        <TextField
          select
          size="small"
          label={t('status')}
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 220 }}
        >
          <MenuItem value="all">{t('allStatuses')}</MenuItem>
          <MenuItem value="pending">{t('pending')}</MenuItem>
          <MenuItem value="processing"> {t('processing')}</MenuItem>
          <MenuItem value="completed"> {t('completed')}</MenuItem>
          <MenuItem value="cancelled">{t('cancelled')}</MenuItem>
        </TextField>

        <Typography variant="body2" color="text.secondary">
           {t('numOrders')}: {isRTL ? filteredOrders.length.toLocaleString("fa-IR") : filteredOrders.length}
        </Typography>
      </Stack>

      <DynamicTable<Order>
        columns={columns}
        rows={visibleOrders}
        getRowId={(order) => order.id}
        page={page}
        rowsPerPage={rowsPerPage}
        totalCount={filteredOrders.length}
        onPageChange={setPage}
        onRowsPerPageChange={(value) => {
          setRowsPerPage(value);
          setPage(0);
        }}
        emptyMessage={t('error')}
      />
    </Stack>
  );
}