
"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography,
  Chip,
  Paper,
} from "@mui/material";

import {
  Add,
  Remove,
  Delete,
  ShoppingBagOutlined,
  ArrowForward,
  ArrowBack,
  LocalShippingOutlined,
  ShieldOutlined,
  Inventory2Outlined,
} from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "@/store/hooks";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "@/store/features/cart/cartSlice";

const SHIPPING_COST = 150000;

export default function CartPageClient() {
  const t = useTranslations("Cart");
  const common = useTranslations("Common");
  const locale = useLocale();

  const isRTL = locale === "fa";

  const dispatch = useAppDispatch();

  const items = useAppSelector((state) => state.cart.items);

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const shipping = items.length > 0 ? SHIPPING_COST : 0;

  const total = subtotal + shipping;

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      isRTL ? "fa-IR" : "en-US"
    ).format(price);

  const currency = isRTL ? "تومان" : "Toman";

  if (items.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 } }}>
        <Paper
          variant="outlined"
          sx={{
            maxWidth: 650,
            mx: "auto",
            py: { xs: 6, md: 9 },
            px: 3,
            textAlign: "center",
            borderRadius: 2,
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Box
            sx={{
              width: 100,
              height: 100,
              mx: "auto",
              mb: 3,
              display: "grid",
              placeItems: "center",
              borderRadius: 3,
              bgcolor: "action.hover",
              color: "primary.main",
            }}
          >
            <ShoppingBagOutlined sx={{ fontSize: 48 }} />
          </Box>

          <Typography variant="h5" sx={{fontWeight:800}} mb={1.5}>
            {t("empty")}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 4, maxWidth: 390, mx: "auto" }}
          >
            {t("emptyDescription")}
          </Typography>

          <Button
            component={Link}
            href="/products"
            variant="contained"
            size="large"
            startIcon={
              isRTL ? <ArrowForward /> : <ArrowBack />
            }
            sx={{
              px: 4,
              py: 1.4,
              borderRadius: 1.5,
              boxShadow: "none",
            }}
          >
            {t("continueShopping")}
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      {/* Page Header */}
      <Stack
        direction="row"
        sx={{alignItems:"center",justifyContent:"space-between",mb:3}}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ mb: 0.7 ,fontWeight:800}}
          >
            {t("title")}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {formatPrice(totalQuantity)} {t("itemsCount")}
          </Typography>
        </Box>

        <Chip
          icon={<ShoppingBagOutlined />}
          label={t("cartLabel")}
          color="primary"
          variant="outlined"
          sx={{ borderRadius: 1.5, fontWeight: 700 }}
        />
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 1fr) 330px",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        {/* Cart Items */}
        <Stack spacing={2}>
          {items.map(({ product, quantity }) => (
            <Card
              key={product.id}
              variant="outlined"
              sx={{
                borderRadius: 2,
                borderColor: "divider",
                boxShadow: "none",
                overflow: "hidden",
              }}
            >
              <CardContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{alignItems:"center"}}
                >
                  {/* Product Image */}
                  <Box
                    component={Link}
                    href={`/products/${product.id}`}
                    sx={{
                      width: { xs: 90, sm: 125 },
                      height: { xs: 100, sm: 125 },
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: "action.hover",
                      borderRadius: 1.5,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      component="img"
                      src={product.thumbnail || product.images?.[0]}
                      alt={product.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        p: 1,
                      }}
                    />
                  </Box>

                  {/* Product Information */}
                  <Stack
                    sx={{flex:1,minWidth:0,justifyContent:"space-between",alignSelf:"stretch"}}
                    spacing={1.5}
                  >
                    <Box>
                      <Typography
                        component={Link}
                        href={`/products/${product.id}`}
                        variant="subtitle1"
                        color="text.primary"
                        sx={{
                        fontWeight:700,
                          textDecoration: "none",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        {product.title}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{mb:0.7,display:"block"}}
                      >
                        {product.brand || product.category}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={0.7}
                        sx={{alignItems:"center",mt:1}}
                      >
                        <Box
                          sx={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            bgcolor:
                              product.stock > 0
                                ? "success.main"
                                : "error.main",
                          }}
                        />

                        <Typography
                          variant="caption"
                          color={
                            product.stock > 0
                              ? "success.main"
                              : "error.main"
                          }
                        >
                          {product.stock > 0
                            ? t("available")
                            : t("outOfStock")}
                        </Typography>
                      </Stack>
                    </Box>

                    {/* Price */}
                    <Typography
                      sx={{fontWeight:800}}
                      color="primary.main"
                      variant="subtitle1"
                    >
                      {formatPrice(product.price )}{" "}
                      <Typography
                        component="span"
                        variant="caption"
                        color="text.secondary"
                      >
                        {currency}
                      </Typography>
                    </Typography>
                  </Stack>

                  {/* Quantity and Delete */}
                  <Stack
                    sx={{
                        alignItems:"center",
                        justifyContent:"space-between",
                        alignSelf:"stretch"
                    }}
                    spacing={1}
                  >
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() =>
                        dispatch(removeFromCart(product.id))
                      }
                      aria-label={t("remove")}
                    >
                      <Delete fontSize="small" />
                    </IconButton>

                    <Stack
                      direction="row"
                      sx={{
                        alignItems:"center",
                        border: 1,
                        borderColor: "divider",
                        borderRadius: 1.5,
                        overflow: "hidden",
                      }}
                    >
                      <IconButton
                        size="small"
                        disabled={quantity <= 1}
                        onClick={() =>
                          dispatch(decreaseQuantity(product.id))
                        }
                        aria-label={t("decreaseQuantity")}
                        sx={{ borderRadius: 0 }}
                      >
                        <Remove fontSize="small" />
                      </IconButton>

                      <Typography
                        sx={{
                          fontSize:14,
                          fontWeight:700,
                          minWidth: 27,
                          textAlign: "center",
                        }}
                      >
                        {quantity}
                      </Typography>

                      <IconButton
                        size="small"
                        disabled={quantity >= product.stock}
                        onClick={() =>
                          dispatch(increaseQuantity(product.id))
                        }
                        aria-label={t("increaseQuantity")}
                        sx={{ borderRadius: 0 }}
                      >
                        <Add fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}

          {/* Shopping Benefits */}
          <Paper
            variant="outlined"
            sx={{
              p: 2,
              borderRadius: 2,
              borderColor: "divider",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              sx={{justifyContent:"space-around",gap:2}}
            >
              <Stack direction="row" sx={{alignItems:"center",gap:1}} >
                <LocalShippingOutlined color="action" />
                <Typography variant="caption" color="text.secondary">
                  {t("benefitShipping")}
                </Typography>
              </Stack>

              <Stack direction="row" sx={{alignItems:"center",gap:1}}>
                <ShieldOutlined color="action" />
                <Typography variant="caption" color="text.secondary">
                  {t("benefitPayment")}
                </Typography>
              </Stack>

              <Stack direction="row" sx={{alignItems:"center",gap:1}}>
                <Inventory2Outlined color="action" />
                <Typography variant="caption" color="text.secondary">
                  {t("benefitPackaging")}
                </Typography>
              </Stack>
            </Stack>
          </Paper>
        </Stack>

        {/* Order Summary */}
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            borderRadius: 2,
            borderColor: "divider",
            position: { md: "sticky" },
            top: { md: 100 },
          }}
        >
          <Typography variant="h6" sx={{fontWeight:800,mb:2.5}}>
            {t("orderSummary")}
          </Typography>

          <Stack sx={{gap:2}}>
            <Stack direction="row" sx={{justifyContent:"space-between"}}>
              <Typography color="text.secondary" variant="body2">
                {t("subtotal")}
              </Typography>

              <Typography fontWeight={600} variant="body2">
                {formatPrice(subtotal)} {currency}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography color="text.secondary" variant="body2">
                {t("shipping")}
              </Typography>

              <Typography fontWeight={600} variant="body2">
                {formatPrice(shipping)} {currency}
              </Typography>
            </Stack>

            <Divider />

            <Stack direction="row" sx={{justifyContent:"space-around"}}>
              <Typography sx={{fontWeight:800}}>
                {t("total")}
              </Typography>

              <Box sx={{display:"flex", alignItems:"center", textAlign:"end"}}>
                <Typography
                  color="primary.main"
                  fontWeight={900}
                  fontSize={19}
                >
                  {formatPrice(total)}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  {currency}
                </Typography>
              </Box>
            </Stack>

            <Button
              fullWidth
              variant="contained"
              size="large"
              endIcon={
                isRTL ? <ArrowBack /> : <ArrowForward />
              }
              onClick={() => {
                // مرحله بعد: اتصال به صفحه تسویه حساب
              }}
              sx={{
                py: 1.5,
                borderRadius: 1.5,
                fontWeight: 800,
                boxShadow: "none",
                "&:hover": { boxShadow: "none" },
              }}
            >
              {t("checkout")}
            </Button>

            <Button
              component={Link}
              href="/products"
              fullWidth
              variant="outlined"
              size="large"
              sx={{
                py: 1.2,
                borderRadius: 1.5,
                fontWeight: 700,
              }}
            >
              {t("continueShopping")}
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Container>
  );
}
