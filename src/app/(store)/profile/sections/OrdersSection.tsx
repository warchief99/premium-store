
"use client";

import { useMemo, useState } from "react";
import {
  Box, Button, Card, CardContent, Chip, Stack, Tab, Tabs, Typography,
} from "@mui/material";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import { useTranslations } from "next-intl";

type OrderStatus = "processing" | "delivered" | "cancelled";

type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: string[];
};

const orders: Order[] = [
  {
    id: "NOVA-1405-00124",
    date: "2026/11/18",
    status: "processing",
    total: 2450000,
    items: ["Essence Mascara Lash Princess", "Eyeshadow Palette"],
  },
  {
    id: "NOVA-1405-00108",
    date: "2026/11/10",
    status: "delivered",
    total: 1890000,
    items: ["Maybelline Fit Me Foundation"],
  },
  {
    id: "NOVA-1405-00091",
    date: "2026/10/28",
    status: "cancelled",
    total: 720000,
    items: ["Eyeshadow Palette with Mirror"],
  },
];

const filters = ["all", "processing", "delivered", "cancelled"] as const;

export default function OrdersSection() {
  const t = useTranslations("profilePage.ordersPage");
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");

  const filteredOrders = useMemo(
    () => orders.filter((order) => filter === "all" || order.status === filter),
    [filter],
  );

  const formatPrice = (value: number) =>
    new Intl.NumberFormat("fa-IR").format(value);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography sx={{fontWeight:800}} variant="h6">{t("title")}</Typography>
        <Typography color="text.secondary" sx={{fontSize:13, mt:0.5}}>
          {t("description")}
        </Typography>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <Tabs
          value={filter}
          onChange={(_, value) => setFilter(value)}
          variant="scrollable"
          scrollButtons="auto"
        >
          {filters.map((item) => (
            <Tab key={item} value={item} label={t(`filters.${item}`)} />
          ))}
        </Tabs>
      </Card>

      {filteredOrders.length === 0 ? (
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent sx={{ py: 7, textAlign: "center" }}>
            <ShoppingBagOutlined sx={{ fontSize: 44, color: "text.disabled" }} />
            <Typography sx={{mt:1, fontWeight:700}}>{t("emptyTitle")}</Typography>
            <Typography color="text.secondary" sx={{fontSize:13, mt:1}}>
              {t("emptyDescription")}
            </Typography>
          </CardContent>
        </Card>
      ) : (
        filteredOrders.map((order) => (
          <Card key={order.id} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{
                justifyContent:"space-between",
                gap:2}}
              >
                <Box>
                  <Typography sx={{fontWeight:800, fontSize:14}}>
                    {t("orderNumber")}: {order.id}
                  </Typography>
                  <Typography color="text.secondary" sx={{fontSize:12, mt:0.7}}>
                    {t("orderDate")}: {order.date}
                  </Typography>
                </Box>
                <Chip
                  size="small"
                  color={
                    order.status === "delivered"
                      ? "success"
                      : order.status === "cancelled"
                        ? "default"
                        : "warning"
                  }
                  label={t(`status.${order.status}`)}
                />
              </Stack>

              <Box sx={{ my: 2, borderBottom: 1, borderColor: "divider" }} />

              <Stack spacing={1}>
                {order.items.map((item) => (
                  <Typography key={item} sx={{fontSize:13}}>{item}</Typography>
                ))}
              </Stack>

              <Box sx={{ my: 2, borderBottom: 1, borderColor: "divider" }} />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{alignItems:{ sm: "center" },
                justifyContent:"space-between",
                gap:1.5}}
              >
                <Typography sx={{fontSize:13, fontWeight:700}}>
                  {t("total")}: {formatPrice(order.total)} {t("rial")}
                </Typography>
                <Button variant="outlined" size="small" sx={{ borderRadius: 2 }}>
                  {t("details")}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
    </Stack>
  );
}
