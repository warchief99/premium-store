
"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import DynamicTable, {
  type DynamicTableColumn,
} from "@/components/common/DynamicTable";
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Container,
  InputAdornment,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Typography,
  Skeleton,
  Alert,
} from "@mui/material";

import SearchOutlined from "@mui/icons-material/SearchOutlined";
import PeopleAltOutlined from "@mui/icons-material/PeopleAltOutlined";
import RefreshOutlined from "@mui/icons-material/RefreshOutlined";

import {
  useGetUsersQuery,
  type User,
} from "@/services/usersApi";

export default function UsersPageClient() {
  const t = useTranslations("AdminUsers");
  const locale = useLocale();
  const isRTL = locale === "fa";

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const columns: DynamicTableColumn<User>[] = [
    {
        id: "id",
        label: t('id'),
        width: 80,
        align: "center",
    },
    {
        id: "user",
        label: t("user"),
        render: (user) => (
        <Stack direction="row" sx={{alignItems:"center",gap:1.5}}>
            <Avatar src={user.image}>
            {user.firstName?.[0]}
            </Avatar>

            <Box>
            <Typography fontWeight={600}>
                {user.firstName} {user.lastName}
            </Typography>

            <Typography variant="caption" color="text.secondary">
                @{user.username}
            </Typography>
            </Box>
        </Stack>
        ),
    },
    {
        id: "email",
        label: t("email"),
    },
    {
        id: "phone",
        label: t("phone"),
    },
    {
        id: "role",
        label: t("role"),
        render: (user) => (
        <Chip
            label={user.role === "admin" ? "مدیر" : "کاربر"}
            color={user.role === "admin" ? "primary" : "default"}
            size="small"
        />
        ),
    },
    ];
  const rowsPerPage = 10;

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetUsersQuery({
    page: page + 1,
    limit: rowsPerPage,
    search,
  });

  const users = data?.users ?? [];
  const total = data?.total ?? 0;
  const getFullName = (user: User) =>
    `${user.firstName} ${user.lastName}`;

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
            alignItems:{ xs: "flex-start", sm: "center" },
            gap:2,
            mb:4,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{fontWeight:900, fontSize: { xs: 24, md: 30 }, mb: 1 }}
          >
            {t("title")}
          </Typography>

          <Typography color="text.secondary">
            {t("description")}
          </Typography>
        </Box>

       
      </Stack>

      {/* Stats */}
      <Card
        variant="outlined"
        sx={{
          mb: 3,
          p: 2.5,
          borderRadius: 2,
          borderColor: "divider",
          boxShadow: "none",
        }}
      >
        <Stack direction="row" sx={{alignItems:"center",gap:2}}>
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <PeopleAltOutlined />
          </Box>

          <Box>
            <Typography color="text.secondary" variant="body2">
              {t("totalUsers")}
            </Typography>

            <Typography variant="h5" sx={{fontWeight:900}}>
              {isLoading ? (
                <Skeleton width={70} />
              ) : (
                new Intl.NumberFormat(locale).format(total)
              )}
            </Typography>
          </Box>
        </Stack>
      </Card>

      {/* Users Table */}
        <Box>
            <Typography variant="h6" sx={{fontWeight:800}}>
              {t("usersList")}
            </Typography>

            <Typography variant="body2" color="text.secondary" mt={0.5}>
              {t("usersListDescription")}
            </Typography>
        </Box>
        <Box
          sx={{
            py: { xs: 2, md: 3 },
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
         

          <TextField
            size="small"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
            placeholder={t("searchPlaceholder")}
            sx={{
              width: { xs: "100%", sm: 280 },
             
            }}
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
            startIcon={<RefreshOutlined />}
            onClick={() => refetch()}
            disabled={isFetching}
            sx={{ fontWeight: 700 }}
            >
            {t("refresh")}
          </Button>
        </Box>

        {isError && (
          <Box px={3} pb={2}>
            <Alert
              severity="error"
              action={
                <Button color="inherit" onClick={() => refetch()}>
                  {t("retry")}
                </Button>
              }
            >
              {t("loadError")}
            </Alert>
          </Box>
        )}

       <DynamicTable<User>
            columns={columns}
            rows={users}
            getRowId={(user) => user.id}
            loading={isLoading}
            page={page}
            rowsPerPage={limit}
            totalCount={total}
            onPageChange={setPage}
            onRowsPerPageChange={(nextLimit) => {
                setLimit(nextLimit);
                setPage(0);
            }}
            emptyMessage="کاربری پیدا نشد"
        />
     
    </Container>
  );
}
