"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import AccountBalanceWalletOutlined from "@mui/icons-material/AccountBalanceWalletOutlined";
import DiamondOutlined from "@mui/icons-material/DiamondOutlined";
import CurrencyBitcoinOutlined from "@mui/icons-material/CurrencyBitcoinOutlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";

export default function ActivitySection() {
  const t = useTranslations("profilePage");

  const cards = [
    {
      title: t("digitalGold"),
      value: "—",
      unit: t("rial"),
      action: t("buyAndSell"),
      href: "/wealth/my-assets",
      icon: <DiamondOutlined color="primary" />,
    },
    {
      title: t("wallet"),
      value: "—",
      unit: t("rial"),
      action: t("increaseBalance"),
      href: "/profile/wallet",
      icon: <AccountBalanceWalletOutlined color="primary" />,
    },
    {
      title: t("digicoin"),
      value: "۰",
      unit: t("coinUnit"),
      action: t("viewMissions"),
      href: "/superapp/digicoin",
      icon: <CurrencyBitcoinOutlined color="primary" />,
    },
  ];

  return (
    <Stack spacing={3}>
      <Box>
        <Typography sx={{fontWeight:800,fontSize:20}}>
          {t("activityTitle")}
        </Typography>
        <Typography color="text.secondary" sx={{mt:0.5,fontSize:13}}>
          {t("activityDescription")}
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {cards.map((card) => (
          <Grid key={card.title} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" sx={{alignItems:"center",gap:1}}>
                  {card.icon}
                  <Typography sx={{fontSize:13}} color="text.secondary">
                    {card.title}
                  </Typography>
                </Stack>

                <Typography variant="h5" sx={{mt:2,fontWeight:800}}>
                  {card.value}
                </Typography>

                <Typography color="text.secondary" sx={{fontSize:12}}>
                  {card.unit}
                </Typography>

                <Button
                  component={Link}
                  href={card.href}
                  size="small"
                  sx={{ mt: 1.5 }}
                >
                  {card.action}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent>
          <Stack direction="row" sx={{alignItems:"center",gap:1,mb:2}}>
            <ShoppingBagOutlined color="primary" />
            <Typography sx={{fontWeight:800}}>
              {t("myOrders")}
            </Typography>
          </Stack>

          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: "action.hover",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box>
              <Typography sx={{fontWeight:700, fontSize:14}}>
                {t("processingOrders")}
              </Typography>
              <Typography color="text.secondary" sx={{mt:0.5, fontSize:12}}>
                {t("processingDescription")}
              </Typography>
            </Box>

            <Button component={Link} href="/profile/orders" size="small">
              {t("viewAll")}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
}