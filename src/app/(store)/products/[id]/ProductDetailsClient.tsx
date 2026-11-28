
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Grid,
  IconButton,
  Paper,
  Rating,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  FavoriteBorderRounded,
  FavoriteRounded,
  ShoppingCartOutlined,
  LocalShippingOutlined,
  VerifiedOutlined,
  ReplayRounded,
  ShieldOutlined,
  Inventory2Outlined,
  RemoveRounded,
  AddRounded,
  StarRounded,
  ArrowBackIosNewRounded,
  ArrowForwardIosRounded,
} from "@mui/icons-material";

import {
  useGetProductByIdQuery,
} from "@/services/productsApi";

import type { Product } from "@/services/productsApi";

import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/features/cart/cartSlice";

export default function ProductDetailsClient() {
  const t = useTranslations("ProductDetails");
  const locale = useLocale();
  const params = useParams<{ id: string }>();

  const dispatch = useAppDispatch();

  const productId = Number(params.id);

  const {
    data: product,
    isLoading,
    isError,
    refetch,
  } = useGetProductByIdQuery(productId, {
    skip: !Number.isInteger(productId) || productId <= 0,
  });

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);

  const isFa = locale === "fa";

  const formatNumber = (value: number) =>
    new Intl.NumberFormat(isFa ? "fa-IR" : "en-US").format(value);

  const formatPrice = (value: number) =>
    new Intl.NumberFormat(isFa ? "fa-IR" : "en-US", {
      maximumFractionDigits: 2,
    }).format(value);

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "65vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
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
      </Container>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : product.thumbnail
        ? [product.thumbnail]
        : [];

  const discount = Math.round(product.discountPercentage ?? 0);

  const oldPrice =
    discount > 0
      ? product.price / (1 - discount / 100)
      : null;

  const reviewCount = product.reviews?.length ?? 0;

  const isAvailable = product.stock > 0;

  const handleAddToCart = () => {
    if (!isAvailable) return;

    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(product.stock, prev + 1));
  };

  const specifications = [
    {
      label: t("brand"),
      value: product.brand || t("notSpecified"),
    },
    {
      label: t("category"),
      value: product.category,
    },
    {
      label: t("sku"),
      value: product.sku || t("notSpecified"),
    },
    {
      label: t("stock"),
      value: formatNumber(product.stock),
    },
    {
      label: t("weight"),
      value: product.weight
        ? `${formatNumber(product.weight)} ${t("weightUnit")}`
        : t("notSpecified"),
    },
    {
      label: t("dimensions"),
      value: product.dimensions
        ? `${formatNumber(product.dimensions.width)} × ${formatNumber(
            product.dimensions.height
          )} × ${formatNumber(product.dimensions.depth)}`
        : t("notSpecified"),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "70vh",
        bgcolor: "background.default",
        py: { xs: 2.5, md: 4 },
      }}
    >
      <Container maxWidth="xl">

        {/* Breadcrumb */}
        <Stack
        direction="row"
          sx={{
            gap:1,
            alignItems:"center",
            display:"flex",

            mb: 3,
            flexWrap: "wrap",
            color: "text.secondary",
          }}
        >
          <Typography
            component="a"
            href="/"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              fontSize: 13,
              "&:hover": {
                color: "primary.main",
              },
            }}
          >
            {t("home")}
          </Typography>

          <Typography sx={{ fontSize: 12 }}> / </Typography>

          <Typography
            component="a"
            href="/products"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              fontSize: 13,
              "&:hover": {
                color: "primary.main",
              },
            }}
          >
            {t("products")}
          </Typography>

          <Typography sx={{ fontSize: 12 }}> / </Typography>

          <Typography
            sx={{
              color: "text.primary",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {product.title}
          </Typography>
        </Stack>

        {/* Main product section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, md: 3 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
            bgcolor: "background.paper",
          }}
        >
          <Grid container spacing={{ xs: 3, md: 4 }}>

            {/* Product gallery */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                {/* Thumbnails */}
                {images.length > 1 && (
                  <Stack
                    direction={{ xs: "row", sm: "column" }}
                    spacing={1}
                    sx={{
                      order: { xs: 2, sm: 1 },
                      overflowX: "auto",
                      overflowY: "hidden",
                      maxWidth: { xs: "100%", sm: 76 },
                      flexShrink: 0,
                      pb: 0.5,
                    }}
                  >
                    {images.map((image, index) => (
                      <Box
                        key={`${image}-${index}`}
                        component="button"
                        type="button"
                        onClick={() => setSelectedImage(index)}
                        sx={{
                          width: 68,
                          height: 68,
                          minWidth: 68,
                          border: "1px solid",
                          borderColor:
                            selectedImage === index
                              ? "primary.main"
                              : "divider",
                          borderRadius: 2,
                          bgcolor: "background.paper",
                          p: 0.5,
                          cursor: "pointer",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          component="img"
                          src={image}
                          alt={`${product.title} ${index + 1}`}
                          sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      </Box>
                    ))}
                  </Stack>
                )}

                {/* Main image */}
                <Box
                  sx={{
                    order: { xs: 1, sm: 2 },
                    flex: 1,
                    minWidth: 0,
                    position: "relative",
                    minHeight: { xs: 280, sm: 390, md: 440 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "background.paper",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  {images[selectedImage] && (
                    <Box
                      component="img"
                      src={images[selectedImage]}
                      alt={product.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        maxHeight: 440,
                        objectFit: "contain",
                        p: { xs: 2, md: 3 },
                      }}
                    />
                  )}

                  {discount > 0 && (
                    <Chip
                      label={`${formatNumber(discount)}٪ ${t("discount")}`}
                      sx={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                        bgcolor: "#ef4056",
                        color: "#fff",
                        fontWeight: 800,
                      }}
                    />
                  )}

                  <Tooltip
                    title={
                      favorite
                        ? t("removeFavorite")
                        : t("addFavorite")
                    }
                  >
                    <IconButton
                      onClick={() => setFavorite((prev) => !prev)}
                      sx={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        bgcolor: "background.paper",
                        border: "1px solid",
                        borderColor: "divider",
                        color: favorite ? "error.main" : "text.secondary",
                        "&:hover": {
                          bgcolor: "action.hover",
                        },
                      }}
                    >
                      {favorite ? (
                        <FavoriteRounded />
                      ) : (
                        <FavoriteBorderRounded />
                      )}
                    </IconButton>
                  </Tooltip>

                  {images.length > 1 && (
                    <>
                      <IconButton
                        onClick={() =>
                          setSelectedImage((prev) =>
                            prev === 0 ? images.length - 1 : prev - 1
                          )
                        }
                        sx={{
                          position: "absolute",
                          left: 8,
                          top: "50%",
                          transform: "translateY(-50%)",
                          bgcolor: "background.paper",
                          border: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        {isFa ? (
                          <ArrowForwardIosRounded fontSize="small" />
                        ) : (
                          <ArrowBackIosNewRounded fontSize="small" />
                        )}
                      </IconButton>

                      <IconButton
                        onClick={() =>
                          setSelectedImage((prev) =>
                            prev === images.length - 1 ? 0 : prev + 1
                          )
                        }
                        sx={{
                          position: "absolute",
                          right: 8,
                          top: "50%",
                          transform: "translateY(-50%)",
                          bgcolor: "background.paper",
                          border: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        {isFa ? (
                          <ArrowBackIosNewRounded fontSize="small" />
                        ) : (
                          <ArrowForwardIosRounded fontSize="small" />
                        )}
                      </IconButton>
                    </>
                  )}
                </Box>
              </Box>
            </Grid>

            {/* Product information */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2.5}>

                {/* Category and brand */}
                <Stack
                  direction="row"
                  sx={{alignItems:"center",flexWrap:"wrap",gap:1}}
                >
                  <Chip
                    size="small"
                    label={product.category}
                    variant="outlined"
                    color="primary"
                  />

                  {product.brand && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      {t("brand")}: {product.brand}
                    </Typography>
                  )}
                </Stack>

                {/* Title */}
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      lineHeight: 1.8,
                      fontSize: {
                        xs: 20,
                        md: 26,
                      },
                    }}
                  >
                    {product.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                      lineHeight: 2,
                    }}
                  >
                    {product.description}
                  </Typography>
                </Box>

                {/* Rating */}
                <Stack
                  direction="row"
                  sx={{alignItems:"center",flexWrap:"wrap",gap:1}}
                >
                  <Rating
                    value={product.rating ?? 0}
                    precision={0.1}
                    readOnly
                    size="small"
                  />

                  <Typography
                    variant="body2"
                    sx={{fontWeight:700}}
                  >
                    {product.rating?.toFixed(1) ?? "0"}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    ({formatNumber(reviewCount)} {t("reviews")})
                  </Typography>
                </Stack>

                <Divider />

                {/* Product highlights */}
                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ mb: 1.5,fontWeight:800 }}
                  >
                    {t("productFeatures")}
                  </Typography>

                  <Grid container spacing={1.5}>
                    {[
                      {
                        icon: <LocalShippingOutlined />,
                        text: product.shippingInformation || t("shipping"),
                      },
                      {
                        icon: <VerifiedOutlined />,
                        text: product.warrantyInformation || t("warranty"),
                      },
                      {
                        icon: <ReplayRounded />,
                        text: product.returnPolicy || t("returnPolicy"),
                      },
                    ].map((item, index) => (
                      <Grid
                        size={{ xs: 12, sm: 4 }}
                        key={index}
                      >
                        <Stack
                          direction="row"
                          sx={{
                            alignItems:"center",
                            gap:1,
                            p: 1.25,
                            height: "100%",
                            borderRadius: 2,
                            bgcolor: "action.hover",
                          }}
                        >
                          <Box
                            sx={{
                              color: "primary.main",
                              display: "flex",
                            }}
                          >
                            {item.icon}
                          </Box>

                          <Typography
                            variant="caption"
                            sx={{
                              lineHeight: 1.8,
                              color: "text.secondary",
                            }}
                          >
                            {item.text}
                          </Typography>
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                <Divider />

                {/* Purchase card */}
                <Card
                  elevation={0}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                    bgcolor: "background.default",
                  }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Stack spacing={2}>

                      <Stack
                        direction="row"
                        sx={{alignItems:"center",justifyContent:"space-between"}}
                      >
                        <Stack
                          direction="row"
                         sx={{alignItems:"center",gap:1}}
                        >
                          <Inventory2Outlined
                            color={isAvailable ? "success" : "error"}
                          />

                          <Typography
                            variant="body2"
                            sx={{fontWeight:700}}
                            color={isAvailable ? "success.main" : "error.main"}
                          >
                            {isAvailable
                              ? t("available")
                              : t("outOfStock")}
                          </Typography>
                        </Stack>

                        {isAvailable && (
                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            {t("stockCount", {
                              count: formatNumber(product.stock),
                            })}
                          </Typography>
                        )}
                      </Stack>

                      {discount > 0 && oldPrice !== null && (
                        <Stack
                          direction="row"
                         sx={{alignItems:"center",gap:1}}
                        >
                          <Chip
                            size="small"
                            label={`${formatNumber(discount)}٪`}
                            sx={{
                              bgcolor: "#ef4056",
                              color: "#fff",
                              fontWeight: 800,
                            }}
                          />

                          <Typography
                            variant="body2"
                            color="text.disabled"
                            sx={{ textDecoration: "line-through" }}
                          >
                            {formatPrice(oldPrice)} {t("currency")}
                          </Typography>
                        </Stack>
                      )}

                      <Box>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {t("finalPrice")}
                        </Typography>

                        <Stack
                          direction="row"
                          sx={{alignItems:"baseline",flexWrap:"wrap",gap:0.75}}
                        >
                          <Typography
                            variant="h4"
                            sx={{
                              fontWeight: 900,
                              fontSize: {
                                xs: 25,
                                md: 30,
                              },
                            }}
                          >
                            {formatPrice(product.price)}
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            {t("currency")}
                          </Typography>
                        </Stack>
                      </Box>

                      {isAvailable && (
                        <>
                          {/* Quantity */}
                          <Stack
                            direction="row"
                            sx={{alignItems:"center",justifyContent:"space-between"}}
                          >
                            <Typography
                              variant="body2"
                              sx={{fontWeight:600}}
                            >
                              {t("quantity")}
                            </Typography>

                            <Stack
                              direction="row"
                              sx={{
                                alignItems:"center",
                                gap:1,
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                p: 0.5,
                              }}
                            >
                              <IconButton
                                size="small"
                                onClick={decreaseQuantity}
                                disabled={quantity <= 1}
                              >
                                <RemoveRounded fontSize="small" />
                              </IconButton>

                              <Typography
                                sx={{
                                  minWidth: 24,
                                  textAlign: "center",
                                  fontWeight: 700,
                                }}
                              >
                                {formatNumber(quantity)}
                              </Typography>

                              <IconButton
                                size="small"
                                onClick={increaseQuantity}
                                disabled={quantity >= product.stock}
                              >
                                <AddRounded fontSize="small" />
                              </IconButton>
                            </Stack>
                          </Stack>

                          {/* Add to cart */}
                          <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            onClick={handleAddToCart}
                            startIcon={<ShoppingCartOutlined />}
                            sx={{
                              py: 1.5,
                              borderRadius: 2.5,
                              fontWeight: 800,
                              boxShadow: "none",
                              "&:hover": {
                                boxShadow: "none",
                              },
                            }}
                          >
                            {t("addToCart")}
                          </Button>
                        </>
                      )}

                    </Stack>
                  </CardContent>
                </Card>

              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Specifications */}
        <Paper
          elevation={0}
          sx={{
            mt: 3,
            p: { xs: 2, md: 3 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
            bgcolor: "background.paper",
          }}
        >
          <Stack
            direction="row"
            sx={{ mb: 3,alignItems:"center",gap:1 }}
          >
            <ShieldOutlined color="primary" />

            <Typography
              variant="h6"
              sx={{fontWeight:800}}
            >
              {t("specifications")}
            </Typography>
          </Stack>

          <Grid container spacing={1.5}>
            {specifications.map((item) => (
              <Grid
                size={{ xs: 12, sm: 6, md: 4 }}
                key={item.label}
              >
                <Stack
                  direction="row"
                  sx={{
                    gap:2,
                    alignItems:"center",
                    justifyContent:"space-between",
                    p: 1.75,
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    minHeight: 58,
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {item.label}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                    textAlign: "end",
                    fontWeight: 700,
                    }}
                  >
                    {item.value}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* Reviews */}
        <Paper
          elevation={0}
          sx={{
            mt: 3,
            p: { xs: 2, md: 3 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
            bgcolor: "background.paper",
          }}
        >
          <Stack
            direction="row"
            sx={{ mb: 3,alignItems:"center",justifyContent:"space-between" }}
          >
            <Typography
              variant="h6"
              sx={{fontWeight:800}}
            >
              {t("customerReviews")}
            </Typography>

            <Chip
              icon={<StarRounded />}
              label={`${product.rating?.toFixed(1) ?? "0"} / 5`}
              color="warning"
              variant="outlined"
            />
          </Stack>

          {reviewCount > 0 ? (
            <Stack spacing={2}>
              {product.reviews.map((review, index) => (
                <Box key={`${review.reviewerEmail}-${index}`}>
                  <Stack
                    direction="row"
                    sx={{
                      alignItems:"center",
                      justifyContent:"space-between",
                      flexWrap:"wrap",
                      gap:1,
                    }}
                    
                  >
                    <Box>
                      <Typography
                        variant="body2"
                        sx={{fontWeight:800}}
                      >
                        {review.reviewerName}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {new Date(review.date).toLocaleDateString(
                          isFa ? "fa-IR" : "en-US"
                        )}
                      </Typography>
                    </Box>

                    <Rating
                      value={review.rating}
                      readOnly
                      size="small"
                    />
                  </Stack>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                      lineHeight: 2,
                    }}
                  >
                    {review.comment}
                  </Typography>

                  {index !== reviewCount - 1 && (
                    <Divider sx={{ mt: 2 }} />
                  )}
                </Box>
              ))}
            </Stack>
          ) : (
            <Typography
              color="text.secondary"
              variant="body2"
            >
              {t("noReviews")}
            </Typography>
          )}
        </Paper>

      </Container>
    </Box>
  );
}
