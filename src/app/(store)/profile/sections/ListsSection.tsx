"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import FavoriteBorderOutlined from "@mui/icons-material/FavoriteBorderOutlined";
import MoreHorizOutlined from "@mui/icons-material/MoreHorizOutlined";
import DeleteOutlineOutlined from "@mui/icons-material/DeleteOutlineOutlined";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import AddOutlined from "@mui/icons-material/AddOutlined";
import FavoriteOutlined from "@mui/icons-material/FavoriteOutlined";

import { useTranslations } from "next-intl";

type FavoriteProduct = {
  id: number;
  title: string;
  image: string;
  price: number;
  oldPrice?: number;
  discount?: number;
};

type FavoriteList = {
  id: number;
  title: string;
  products: FavoriteProduct[];
};

const initialLists: FavoriteList[] = [
  {
    id: 1,
    title: "علاقه‌مندی‌های من",
    products: [
      {
        id: 1,
        title: "Essence Mascara Lash Princess",
        image:
          "https://images.unsplash.com/photo-1631214540553-ff044a2f7e3d?w=300",
        price: 385000,
        oldPrice: 450000,
        discount: 14,
      },
      {
        id: 2,
        title: "Eyeshadow Palette with Mirror",
        image:
          "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300",
        price: 720000,
      },
      {
        id: 3,
        title: "Maybelline Fit Me Foundation",
        image:
          "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300",
        price: 890000,
        oldPrice: 1100000,
        discount: 19,
      },
    ],
  },
];

export default function ListsSection() {
  const t = useTranslations("profilePage");
  const [lists, setLists] = useState(initialLists);
  const [activeListId, setActiveListId] = useState(1);

  const activeList = lists.find((list) => list.id === activeListId);

  const removeProduct = (productId: number) => {
    setLists((current) =>
      current.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              products: list.products.filter(
                (product) => product.id !== productId,
              ),
            }
          : list,
      ),
    );
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price);

  return (
    <Stack spacing={3}>
      {/* Page heading */}
      <Stack
        direction="row"
        sx={{
        alignItems:"center",
        justifyContent:"space-between",
        flexWrap:"wrap",
        gap:2}}
      >
        <Box>
          <Typography variant="h6" sx={{fontWeight:800}}>
            {t("listsPage.title")}
          </Typography>

          <Typography color="text.secondary" sx={{fontSize:13, mt:0.5}}>
            {t("listsPage.description")}
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<AddOutlined />}
          sx={{ borderRadius: 2, fontWeight: 700 }}
          onClick={() => {
            const title = window.prompt(
              t("listsPage.newListPrompt"),
            );

            if (!title?.trim()) return;

            const newList: FavoriteList = {
              id: Date.now(),
              title: title.trim(),
              products: [],
            };

            setLists((current) => [...current, newList]);
            setActiveListId(newList.id);
          }}
        >
          {t("listsPage.createList")}
        </Button>
      </Stack>

      {/* Lists summary */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
          },
          gap: 2,
        }}
      >
        {lists.map((list) => (
          <Card
            key={list.id}
            variant="outlined"
            onClick={() => setActiveListId(list.id)}
            sx={{
              cursor: "pointer",
              borderRadius: 3,
              borderColor:
                activeListId === list.id
                  ? "primary.main"
                  : "divider",
              bgcolor:
                activeListId === list.id
                  ? "action.selected"
                  : "background.paper",
              transition: "all .2s",
              "&:hover": {
                borderColor: "primary.main",
              },
            }}
          >
            <CardContent>
              <Stack
                direction="row"
                sx={{
                alignItems:"center",
                justifyContent:"space-between"}}
              >
                <Stack direction="row" sx={{alignItems:"center", gap:1.5}}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: "action.hover",
                      color: "primary.main",
                    }}
                  >
                    <FavoriteBorderOutlined />
                  </Box>

                  <Box>
                    <Typography sx={{fontWeight:700, fontSize:14}}>
                      {list.title}
                    </Typography>

                    <Typography
                      color="text.secondary"
                      sx={{fontSize:12,
                      mt:0.5}}
                    >
                      {t("listsPage.productCount", {
                        count: list.products.length,
                      })}
                    </Typography>
                  </Box>
                </Stack>

                <MoreHorizOutlined color="action" />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Selected list products */}
      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack
            direction="row"
            sx={{
            alignItems:"center",
            justifyContent:"space-between",
            mb:2.5,}}
          >
            <Stack direction="row" sx={{alignItems:"center", gap:1}}>
              <FavoriteOutlined color="error" />

              <Typography sx={{fontWeight:800}}>
                {activeList?.title}
              </Typography>
            </Stack>

            <Chip
              size="small"
              label={t("listsPage.productCount", {
                count: activeList?.products.length ?? 0,
              })}
            />
          </Stack>

          {!activeList?.products.length ? (
            <Box
              sx={{
                py: 7,
                textAlign: "center",
                color: "text.secondary",
              }}
            >
              <FavoriteBorderOutlined
                sx={{ fontSize: 42, mb: 1, opacity: 0.5 }}
              />

              <Typography sx={{fontWeight:700}}>
                {t("listsPage.emptyTitle")}
              </Typography>

              <Typography sx={{fontSize:13, mt:1}}>
                {t("listsPage.emptyDescription")}
              </Typography>
            </Box>
          ) : (
            <Stack divider={<Box sx={{ borderBottom: 1, borderColor: "divider" }} />}>
              {activeList.products.map((product) => (
                <Stack
                  key={product.id}
                  direction="row"
                  sx={{
                  alignItems:"center",
                  gap:2,
                  py:2}}
                >
                  <Box
                    sx={{
                      width: 76,
                      height: 76,
                      flexShrink: 0,
                      position: "relative",
                      borderRadius: 2,
                      bgcolor: "action.hover",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="76px"
                      style={{ objectFit: "contain" }}
                    />
                  </Box>

                  <Box sx={{flex:1, minWidth:0}}>
                    <Typography
                      sx={{
                        fontWeight:600,
                        fontSize:13,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {product.title}
                    </Typography>

                    <Stack
                      direction="row"
                      sx={{
                      alignItems:"center",
                      flexWrap:"wrap",
                      gap:1,
                      mt:1}}
                    >
                      {product.discount && (
                        <Chip
                          size="small"
                          color="error"
                          label={`${product.discount}%`}
                          sx={{ height: 22, fontSize: 11 }}
                        />
                      )}

                      <Typography sx={{fontWeight:800,fontSize:14}}>
                        {formatPrice(product.price)} {t("rial")}
                      </Typography>

                      {product.oldPrice && (
                        <Typography
                          color="text.disabled"
                          sx={{ textDecoration: "line-through" ,fontSize:12}}
                        >
                          {formatPrice(product.oldPrice)}
                        </Typography>
                      )}
                    </Stack>
                  </Box>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                   sx={{alignItems:"center",gap:0.5}}
                  >
                    <IconButton
                      size="small"
                      color="primary"
                      aria-label={t("listsPage.addToCart")}
                      onClick={() => {
                        // این قسمت را به اکشن سبد خرید Redux وصل می‌کنیم.
                      }}
                    >
                      <ShoppingCartOutlined fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      color="error"
                      aria-label={t("listsPage.remove")}
                      onClick={() => removeProduct(product.id)}
                    >
                      <DeleteOutlineOutlined fontSize="small" />
                    </IconButton>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>
    </Stack>
  );
}