
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Card,
  CardContent,
  Box,
  Typography,
  IconButton,
  Stack,
  Chip,
  Tooltip,
} from "@mui/material";

import {
  FavoriteBorderRounded,
  FavoriteRounded,
  ShoppingCartOutlined,
  StarRounded,
} from "@mui/icons-material";

import type { Product } from "@/services/productsApi";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/features/cart/cartSlice";
import { useTranslations, useLocale } from "next-intl";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const [favorite, setFavorite] = useState(false);
  const dispatch = useAppDispatch();
  const t =  useTranslations("ProductCard");
  const locale = useLocale();
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR", {
      maximumFractionDigits: 2,
    }).format(price);

  // Calculate original price using DummyJSON discount
  const discount = Math.round(product.discountPercentage ?? 0);

  const oldPrice =
    discount > 0
      ? product.price / (1 - discount / 100)
      : null;

  const reviewCount = product.reviews?.length ?? 0;

  const image =
    product.thumbnail || product.images?.[0] || "";

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        bgcolor: "background.paper",
        overflow: "hidden",
        transition:
          "border-color 180ms ease, box-shadow 180ms ease",

        "&:hover": {
          borderColor: "grey.400",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 8px 24px rgba(0,0,0,0.2)"
              : "0 8px 24px rgba(0,0,0,0.06)",

          "& .product-image": {
            transform: "scale(1.045)",
          },
        },
      }}
    >
      {/* Product image */}
      <Box
        component={Link}
        href={`/products/${product.id}`}
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "1 / 1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.paper",
          overflow: "hidden",
          p: 2,
        }}
      >
        {image ? (
          <Box
            component="img"
            className="product-image"
            src={image}
            alt={product.title}
            loading="lazy"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              transition: "transform 250ms ease",
            }}
          />
        ) : (
          <ShoppingCartOutlined
            sx={{
              fontSize: 65,
              color: "text.disabled",
            }}
          />
        )}

        {/* Discount */}
        {discount > 0 && (
          <Chip
            label={`${discount.toLocaleString("fa-IR")}٪`}
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              height: 26,
              px: 0.5,
              borderRadius: 1.5,
              bgcolor: "#ef4056",
              color: "#fff",
              fontSize: 12,
              fontWeight: 800,
            }}
          />
        )}

        {/* Favorite */}
        <Tooltip
          title={
            favorite
              ? t('removeFavorite')
              : t('addFavorite')
          }
        >
          <IconButton
            onClick={() => setFavorite((prev) => !prev)}
            aria-label="Toggle favorite"
            size="small"
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              width: 34,
              height: 34,
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              color: favorite ? "error.main" : "text.secondary",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",

              "&:hover": {
                bgcolor: "action.hover",
                color: "error.main",
              },
            }}
          >
            {favorite ? (
              <FavoriteRounded sx={{ fontSize: 19 }} />
            ) : (
              <FavoriteBorderRounded sx={{ fontSize: 19 }} />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      {/* Product content */}
      <CardContent
        sx={{
          p: 1.75,
          pt: 0.5,
          display: "flex",
          flexDirection: "column",
          flex: 1,

          "&:last-child": {
            pb: 1.75,
          },
        }}
      >
        {/* Category */}
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            mb: 0.75,
            fontSize: 11,
            fontWeight: 500,
          }}
        >
          {product.category}
        </Typography>

        {/* Title */}
        <Typography
          component={Link}
          href={`/products/${product.id}`}
          sx={{
            minHeight: 48,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            color: "text.primary",
            textDecoration: "none",
            fontSize: 13,
            lineHeight: 1.9,
            fontWeight: 600,
            transition: "color 150ms ease",

            "&:hover": {
              color: "primary.main",
            },
          }}
        >
          {product.title}
        </Typography>

        {/* Rating */}
        <Stack
          direction="row"
          sx={{
            alignItems:"center",
            gap:0.5,
            mt: 1,
            mb: 1.5,
          }}
        >
          <StarRounded
            sx={{
              color: "#f9a825",
              fontSize: 18,
            }}
          />

          <Typography
            variant="caption"
            sx={{
              color: "text.primary",
              fontWeight: 700,
              fontSize: 12,
            }}
          >
            {product.rating?.toFixed(1) ?? "0"}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontSize: 11 }}
          >
            ({formatPrice(reviewCount)} {t('reviews')})
          </Typography>
        </Stack>

        {/* Price and cart */}
        <Stack
          direction="row"
          alignItems="flex-end"
          justifyContent="space-between"
          spacing={1}
          sx={{
            gap:1,
            alignItems:"flex-end",
            justifyContent:"space-between",
            mt: "auto",
            pt: 1,
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 0.25,
            }}
          >
            {oldPrice !== null && (
              <Typography
                variant="caption"
                color="text.disabled"
                sx={{
                  fontSize: 11,
                  textDecoration: "line-through",
                }}
              >
                {formatPrice(oldPrice)}
              </Typography>
            )}

            <Typography
              sx={{
                color: "text.primary",
                fontSize: { xs: 13, sm: 14 },
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              {formatPrice(product.price)}

              <Typography
                component="span"
                sx={{
                  mr: 0.5,
                  fontSize: 10,
                  fontWeight: 500,
                  color: "text.secondary",
                }}
              >
                {t('currency')}
              </Typography>
            </Typography>
          </Box>

   
        </Stack>

        {/* Stock status */}
        {product.stock <= 5 && product.stock > 0 && (
          <Typography
            variant="caption"
            color="error.main"
            sx={{
              mt: 1,
              fontSize: 10,
              fontWeight: 600,
            }}
          >
           {t("lowStock" ,{count:formatPrice(product.stock)})}
          </Typography>
        )}

        {product.stock <= 0 && (
          <Typography
            variant="caption"
            color="error.main"
            sx={{
              mt: 1,
              fontSize: 10,
              fontWeight: 600,
            }}
          >
            {t('outOfStock')}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
