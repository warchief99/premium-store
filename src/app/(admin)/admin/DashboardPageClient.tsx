"use client";

import {
  Box,
  Grid,
  Paper,
  Typography,
  Stack,
  Avatar,
  LinearProgress,
  Chip,
} from "@mui/material";

import PeopleAltOutlined from "@mui/icons-material/PeopleAltOutlined";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import AttachMoneyOutlined from "@mui/icons-material/AttachMoneyOutlined";
import TrendingUpOutlined from "@mui/icons-material/TrendingUpOutlined";

import { useGetUsersQuery } from "@/services/usersApi";
import { useGetProductsQuery } from "@/services/productsApi";
import { useLocale, useTranslations } from "next-intl";



export default function DashboardPageClient() {
  const t = useTranslations("dashboardPage");
  const locale = useLocale();
  const { data: usersData, isLoading: usersLoading } =
    useGetUsersQuery({
      page: 1,
      limit: 10,
      search: "",
    });

  const { data: productsData, isLoading: productsLoading } =
    useGetProductsQuery({
      page: 1,
      limit: 10,
    });
  const stats = [
    {
      title: t('totalSales'),
      value: "$12,450",
      change: "+12.5%",
      icon: <AttachMoneyOutlined />,
      color: "#16A34A",
    },
    {
      title: t('totalOrders'),
      value: "248",
      change: "+8.2%",
      icon: <ShoppingBagOutlined />,
      color: "#2563EB",
    },
  ];

  const activities = [
  {
    title: t('newOrder'),
    description: t('newOrderDescription',{orderId:'1024'}),
    time: t('minutesAgo',{value:'10'}),
    color: "success" as const,
  },
  {
    title: t('newUser'),
    description: t('newUserDescription'),
    time: t('minutesAgo',{value:'10'}),
    color: "info" as const,
  },
  {
    title: t('productUpdated'),
    description: t('productUpdatedDescription'),
    time: t('hoursAgo',{value:'1'}),
    color: "warning" as const,
  },
];
  const dynamicStats = [
    {
      title: t('totalUsers'),
      value: usersData?.total?.toLocaleString("fa-IR") ?? "—",
      icon: <PeopleAltOutlined />,
      color: "#7C3AED",
      loading: usersLoading,
    },
    {
      title:  t('totalProducts'),
      value: productsData?.total?.toLocaleString("fa-IR") ?? "—",
      icon: <Inventory2Outlined />,
      color: "#EA580C",
      loading: productsLoading,
    },
  ];

  return (
    <Stack spacing={3}>
      {/* Page heading */}
      <Box>
        <Typography variant="h5" sx={{fontWeight:800}}>
          {t('title')}
        </Typography>
        <Typography color="text.secondary" variant="body2" sx={{mt:0.7}}>
         {t('description')}
        </Typography>
      </Box>

      {/* Dynamic statistics */}
      <Grid container spacing={2}>
        {dynamicStats.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, xl: 3 }}>
            <Paper
              variant="outlined"
              sx={{ p: 2.5, borderRadius: 2.5 }}
            >
              <Stack direction="row" sx={{alignItems:"center",gap:2}}>
                <Avatar
                  variant="rounded"
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: `${item.color}18`,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </Avatar>

                <Box flex={1}>
                  <Typography variant="body2" color="text.secondary">
                    {item.title}
                  </Typography>
                  {item.loading ? (
                    <LinearProgress sx={{ mt: 1, maxWidth: 100 }} />
                  ) : (
                    <Typography variant="h5" sx={{fontWeight:800,mt:0.5}}>
                      {item.value}
                    </Typography>
                  )}
                </Box>
              </Stack>
            </Paper>
          </Grid>
        ))}

        {stats.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, xl: 3 }}>
            <Paper
              variant="outlined"
              sx={{ p: 2.5, borderRadius: 2.5 }}
            >
              <Stack direction="row" sx={{alignItems:"center",gap:2}}>
                <Avatar
                  variant="rounded"
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: `${item.color}18`,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </Avatar>

                <Box flex={1}>
                  <Typography variant="body2" color="text.secondary">
                    {item.title}
                  </Typography>
                  <Typography variant="h5" sx={{fontWeight:800,mt:0.5}}>
                    {item.value}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="success.main"
                    sx={{display:"flex",alignItems:"center",gap:0.4,mt:0.4}}
                  >
                    <TrendingUpOutlined sx={{ fontSize: 15 }} />
                    {item.change} {t('vsLastMonth')}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Main dashboard content */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 2.5 }}>
            <Typography sx={{fontWeight:800, mb:0.5}}>
             {t('salesStatus')}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{mb:3}}>
             {t('salesChartDescription')}
            </Typography>

            <Stack
              direction="row"
              sx={{ height: 220,alignItems:"end",justifyContent:"space-between",gap:1 }}
            >
              {[42, 65, 48, 82, 58, 92, 72, 100, 68, 85, 55, 90].map(
                (height, index) => (
                  <Box
                    key={index}
                    sx={{
                      flex: 1,
                      height: `${height}%`,
                      minWidth: 8,
                      borderRadius: "6px 6px 2px 2px",
                      bgcolor: "primary.main",
                      opacity: 0.45 + (index / 12) * 0.55,
                    }}
                  />
                )
              )}
            </Stack>

            <Stack
              direction="row"
              sx={{justifyContent:"space-between",mt:2}}
            >
              {[t('months.farvardin'), t('months.khordad'), t('months.mordad'), t('months.mehr'),t('months.azar'), t('months.esfand')].map(
                (month) => (
                  <Typography
                    key={month}
                    variant="caption"
                    color="text.secondary"
                  >
                    {month}
                  </Typography>
                )
              )}
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper
            variant="outlined"
            sx={{ p: 3, borderRadius: 2.5, height: "100%" }}
          >
            <Typography sx={{fontWeight:800,mb:2.5}}>
             {t('recentActivities')}
            </Typography>

            <Stack spacing={2.5}>
              {activities.map((activity, index) => (
                <Stack
                  key={index}
                  direction="row"
                  sx={{gap:1.5,alignItems:"flex-start"}}
                >
                  <Box
                    sx={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      bgcolor: `${activity.color}.main`,
                      mt: 0.8,
                      flexShrink: 0,
                    }}
                  />

                  <Box flex={1}>
                    <Typography sx={{fontWeight:700,fontSize:14}}>
                      {activity.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{mt:0.3}}
                    >
                      {activity.description}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.disabled"
                      sx={{mt:0.5,display:"block"}}
                    >
                      {activity.time}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2.5 }}>
        <Stack
          direction="row"
          sx={{justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:1}}

        >
          <Box>
            <Typography sx={{fontWeight:800}}>
             {t('managementStatus')}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{mt:0.5}}>
             {t('apiDescription')}
            </Typography>
          </Box>
          <Chip label={t('apiConnected')} color="success" variant="outlined" />
        </Stack>
      </Paper>
    </Stack>
  );
}