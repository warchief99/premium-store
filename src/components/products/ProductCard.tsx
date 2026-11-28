
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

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
  StarRounded,
} from "@mui/icons-material";

import type { Product } from "@/services/productsApi";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const [favorite, setFavorite] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const t = useTranslations("ProductCard");
  const locale = useLocale();

  const isFa = locale === "fa";
  const direction = isFa ? "rtl" : "ltr";

  const formatNumber = (value: number) =>
    new Intl.NumberFormat(isFa ? "fa-IR" : "en-US", {
      maximumFractionDigits: 2,
    }).format(value);

  const discount = Math.round(product.discountPercentage ?? 0);

  const oldPrice =
    discount > 0 && discount < 100
      ? product.price / (1 - discount / 100)
      : null;

  const reviewCount = product.reviews?.length ?? 0;
  const image = product.thumbnail || product.images?.[0] || "";

  const hasImage = Boolean(image) && !imageFailed;

  return (
    <Card
      dir={direction}
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
        transition: "all .25s ease",

        "&:hover": {
          borderColor: "rgba(239,64,86,0.35)",
          boxShadow: "0 10px 28px rgba(0,0,0,0.07)",
          transform: { md: "translateY(-4px)" },

          "& .product-image": {
            transform: "scale(1.06)",
          },
        },
      }}
    >
      {/* Product Image */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "1 / 1",
          overflow: "hidden",
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? "#252932" : "#F5F0E8",
          backgroundImage: (theme) =>
            theme.palette.mode === "dark"
              ? "linear-gradient(145deg, #292E38, #20242C)"
              : "linear-gradient(145deg, #FAF7F1, #F0EBE2)",
        }}
      >
        <Box
          component={Link}
          href={`/products/${product.id}`}
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: { xs: 1.5, sm: 2.5 },
            textDecoration: "none",
          }}
        >
          {hasImage ? (
            <Box
              component="img"
              className="product-image"
              src={image}
              alt={product.title}
              loading="lazy"
              onError={() => setImageFailed(true)}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                transition: "transform .35s ease",
              }}
            />
          ) : (
            <Typography
              sx={{
                color: "text.secondary",
                opacity: 0.65,
                fontSize: 11,
              }}
            >
              {isFa ? "تصویر موجود نیست" : "No image available"}
            </Typography>
          )}
        </Box>

        {/* Discount */}
        {discount > 0 && (
          <Chip
            label={`${formatNumber(discount)}٪`}
            size="small"
            sx={{
              position: "absolute",
              top: 10,
              insetInlineStart: 10,
              height: 25,
              borderRadius: 1.5,
              bgcolor: "#EF4056",
              color: "#fff",
              fontSize: 11,
              fontWeight: 800,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Favorite */}
        <Tooltip
          title={
            favorite
              ? t("removeFavorite")
              : t("addFavorite")
          }
        >
          <IconButton
            onClick={() => setFavorite((prev) => !prev)}
            aria-label="Toggle favorite"
            size="small"
            sx={{
              position: "absolute",
              top: 9,
              insetInlineEnd: 9,
              width: 34,
              height: 34,
              bgcolor: "background.paper",
              color: favorite ? "error.main" : "text.secondary",
              border: "1px solid",
              borderColor: "rgba(0,0,0,0.06)",
              boxShadow: "0 3px 10px rgba(0,0,0,0.07)",

              "&:hover": {
                bgcolor: "background.paper",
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

      {/* Product Details */}
      <CardContent
        sx={{
          p: { xs: 1.3, sm: 1.8 },
          display: "flex",
          flexDirection: "column",
          flex: 1,

          "&:last-child": {
            pb: { xs: 1.3, sm: 1.8 },
          },
        }}
      >
        {/* Category */}
        <Typography
          sx={{
            color: "text.secondary",
            fontSize: { xs: 10, sm: 11 },
            mb: 0.6,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {product.category}
        </Typography>

        {/* Title */}
        <Typography
          component={Link}
          href={`/products/${product.id}`}
          sx={{
            minHeight: { xs: 38, sm: 44 },
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            color: "text.primary",
            textDecoration: "none",
            fontSize: { xs: 11, sm: 13 },
            lineHeight: 1.8,
            fontWeight: 700,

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
          spacing={0.5}
          sx={{
            alignItems:"center",
            mt: 0.8,
            mb: 1.5,
          }}
        >
          <StarRounded
            sx={{
              color: "#F9A825",
              fontSize: 17,
            }}
          />

          <Typography
            sx={{
              color: "text.primary",
              fontWeight: 700,
              fontSize: 11,
            }}
          >
            {product.rating?.toFixed(1) ?? "0"}
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              fontSize: 10,
            }}
          >
            ({formatNumber(reviewCount)} {t("reviews")})
          </Typography>
        </Stack>

        {/* Price - Always Left */}
        <Box
          dir="ltr"
          sx={{
            mt: "auto",
            pt: 1.2,
            borderTop: "1px solid",
            borderColor: "divider",
            textAlign: "left",
            alignItems: "flex-start",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {oldPrice !== null && (
            <Typography
              sx={{
                color: "text.disabled",
                fontSize: 10,
                textDecoration: "line-through",
                mb: 0.4,
                textAlign: "left",
              }}
            >
              {formatNumber(oldPrice)}
            </Typography>
          )}

          <Typography
            sx={{
              color: "text.primary",
              fontSize: { xs: 12, sm: 14 },
              fontWeight: 900,
              whiteSpace: "nowrap",
              textAlign: "left",
            }}
          >
            {formatNumber(product.price)}

            <Box
              component="span"
              sx={{
                mx: 0.5,
                fontSize: 10,
                fontWeight: 500,
                color: "text.secondary",
              }}
            >
              {t("currency")}
            </Box>
          </Typography>
        </Box>

        {/* Low Stock */}
        {product.stock > 0 && product.stock <= 5 && (
          <Typography
            sx={{
              mt: 0.8,
              color: "error.main",
              fontSize: 10,
              fontWeight: 600,
            }}
          >
            {t("lowStock", {
              count: formatNumber(product.stock),
            })}
          </Typography>
        )}

        {/* Out of Stock */}
        {product.stock <= 0 && (
          <Typography
            sx={{
              mt: 0.8,
              color: "error.main",
              fontSize: 10,
              fontWeight: 600,
            }}
          >
            {t("outOfStock")}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
