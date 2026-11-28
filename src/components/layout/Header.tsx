"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useThemeMode } from "@/providers/ThemeModeProvider";
import {
  Box,
  Container,
  Stack,
  Typography,
  IconButton,
  Button,
  InputBase,
  Badge,
  Paper,
  Divider,
} from "@mui/material";

import {
  SearchRounded,
  ShoppingCartOutlined,
  PersonOutlineRounded,
  MenuRounded,
  LocalOfferOutlined,
  StorefrontOutlined,
  SupportAgentOutlined,
  CloseRounded,
  DarkModeOutlined,
  LightModeOutlined,
} from "@mui/icons-material";

import { useAppSelector } from "@/store/hooks";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import ThemeSwitcher from "@/components/common/ThemeSwitcher";

export default function Header() {
  const locale = useLocale();
  const router = useRouter();
  const { mode, toggleMode } = useThemeMode();
  const isFa = locale === "fa";

  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const text = {
    search: isFa ? "جستجو در محصولات" : "Search products",
    login: isFa ? "ورود | ثبت‌نام" : "Login | Register",
    categories: isFa ? "دسته‌بندی کالاها" : "Categories",
    bestSelling: isFa ? "پرفروش‌ترین‌ها" : "Best sellers",
    offers: isFa ? "شگفت‌انگیزها" : "Special offers",
    sell: isFa ? "در فروشگاه ما بفروشید" : "Sell with us",
    support: isFa ? "سوالی دارید؟" : "Need help?",
    allProducts: isFa ? "همه محصولات" : "All products",
    home: isFa ? "خانه" : "Home",
  };

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();

    const value = search.trim();

    if (!value) {
      router.push("/products");
      return;
    }

    router.push(
      `/products?search=${encodeURIComponent(value)}`
    );
  };

  const navItems = [
    {
      label: text.categories,
      href: "/products",
      icon: <MenuRounded fontSize="small" />,
    },
    {
      label: text.bestSelling,
      href: "/products?sort=popular",
      icon: null,
    },
    {
      label: text.offers,
      href: "/products?offer=true",
      icon: <LocalOfferOutlined fontSize="small" />,
    },
  ];

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 1200,
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Top announcement */}
      <Box
        sx={{
          bgcolor: "#EF4056",
          color: "#fff",
          py: 0.8,
          textAlign: "center",
        }}
      >
        <Typography
          variant="caption"
          sx={{ fontSize: 12,fontWeight:700 }}
        >
          {isFa
            ? "ارسال رایگان برای سفارش‌های ویژه"
            : "Free shipping on selected orders"}
        </Typography>
      </Box>

      {/* Main header */}
      <Container maxWidth="xl">
        <Stack
          direction="row"
          spacing={{ xs: 1, md: 2 }}
          sx={{
            py: { xs: 1.5, md: 2 },
            alignItems:"center"
          }}
        >
          {/* Mobile menu */}
          <IconButton
            onClick={() =>
              setMobileMenuOpen((value) => !value)
            }
            sx={{
              display: { xs: "inline-flex", md: "none" },
            }}
            aria-label="Open menu"
          >
            {mobileMenuOpen ? (
              <CloseRounded />
            ) : (
              <MenuRounded />
            )}
          </IconButton>

          {/* Logo */}
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              textDecoration: "none",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: 22, md: 28 },
                fontWeight: 900,
                letterSpacing: "-1px",
                color: "#EF4056",
              }}
            >
              NOVA
            </Typography>
          </Box>

          {/* Search */}
          <Paper
            component="form"
            onSubmit={handleSearch}
            elevation={0}
            sx={{
              display: "flex",
              alignItems: "center",
              flex: 1,
              maxWidth: 650,
              mx: { md: 3 },
              px: 2,
              py: 0.4,
              bgcolor: "action.hover",
              borderRadius: 2.5,
              border: "1px solid transparent",
              transition: "all .2s",
              "&:focus-within": {
                bgcolor: "background.paper",
                borderColor: "#EF4056",
              },
            }}
          >
            <IconButton
              type="submit"
              size="small"
              aria-label="Search"
            >
              <SearchRounded color="action" />
            </IconButton>

            <InputBase
              fullWidth
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder={text.search}
              sx={{
                fontSize: 14,
                px: 1,
                py: 0.8,
              }}
            />
          </Paper>

          {/* Account and cart */}
          <Stack
            direction="row"
            sx={{alignItems:"center"}}
            spacing={{ xs: 0.5, md: 1.5 }}
          >
            <ThemeSwitcher />
            <LanguageSwitcher />

            <Button
              component={Link}
              href="/login"
              variant="outlined"
              color="inherit"
              startIcon={<PersonOutlineRounded />}
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                whiteSpace: "nowrap",
                borderColor: "divider",
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 2,
                px: 1.5,
              }}
            >
              {text.login}
            </Button>

            <Divider
              orientation="vertical"
              flexItem
              sx={{
                display: { xs: "none", sm: "block" },
                mx: 0.5,
              }}
            />

            <IconButton
              component={Link}
              href="/cart"
              aria-label="Shopping cart"
              sx={{
                color: "text.primary",
                borderRadius: 2,
              }}
            >
              <Badge
                badgeContent={cartCount}
                color="error"
                max={99}
              >
                <ShoppingCartOutlined />
              </Badge>
            </IconButton>
          </Stack>
        </Stack>

        {/* Desktop navigation */}
        <Stack
          direction="row"
          spacing={3}
          sx={{
            alignItems:"center",
            display: { xs: "none", md: "flex" },
            minHeight: 44,
            pb: 1,
          }}
        >
          {navItems.map((item, index) => (
            <Button
              key={item.label}
              component={Link}
              href={item.href}
              color="inherit"
              startIcon={item.icon}
              sx={{
                fontSize: 13,
                fontWeight: index === 0 ? 800 : 600,
                color:
                  index === 0
                    ? "text.primary"
                    : "text.secondary",
                px: 0,
                minWidth: "auto",
                "&:hover": {
                  color: "#EF4056",
                  bgcolor: "transparent",
                },
              }}
            >
              {item.label}
            </Button>
          ))}

          <Box sx={{ flex: 1 }} />

          <Button
            component={Link}
            href="/products"
            color="inherit"
            startIcon={<StorefrontOutlined />}
            sx={{
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            {text.sell}
          </Button>

          <Button
            component={Link}
            href="/help"
            color="inherit"
            startIcon={<SupportAgentOutlined />}
            sx={{
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            {text.support}
          </Button>
        </Stack>
      </Container>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            borderTop: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Container sx={{ py: 1.5 }}>
            <Stack spacing={0.5}>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  component={Link}
                  href={item.href}
                  onClick={() =>
                    setMobileMenuOpen(false)
                  }
                  color="inherit"
                  startIcon={item.icon}
                  sx={{
                    justifyContent: "flex-start",
                    py: 1.2,
                    fontWeight: 700,
                  }}
                >
                  {item.label}
                </Button>
              ))}

              <Button
                component={Link}
                href="/login"
                onClick={() =>
                  setMobileMenuOpen(false)
                }
                color="inherit"
                startIcon={<PersonOutlineRounded />}
                sx={{
                  justifyContent: "flex-start",
                  py: 1.2,
                  fontWeight: 700,
                }}
              >
                {text.login}
              </Button>
            </Stack>
          </Container>
        </Box>
      )}
    </Box>
  );
}