
"use client";

import Image from "next/image";
import {
  Box, Button, Card, CardContent, IconButton, Stack, Typography,
} from "@mui/material";
import DeleteOutlineOutlined from "@mui/icons-material/DeleteOutlineOutlined";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import { useState } from "react";
import { useTranslations } from "next-intl";

type Product = {
  id: number;
  title: string;
  image: string;
  price: number;
};

const initialProducts: Product[] = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    image: "https://images.unsplash.com/photo-1631214540553-ff044a2f7e3d?w=300",
    price: 385000,
  },
  {
    id: 2,
    title: "Eyeshadow Palette with Mirror",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300",
    price: 720000,
  },
  {
    id: 3,
    title: "Maybelline Fit Me Foundation",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300",
    price: 890000,
  },
];

export default function RecentlyViewedSection() {
  const t = useTranslations("profilePage.recentlyViewedPage");
  const [products, setProducts] = useState(initialProducts);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h6" sx={{fontWeight:800}}>{t("title")}</Typography>
        <Typography color="text.secondary" sx={{fontSize:13, mt:0.5}}>
          {t("description")}
        </Typography>
      </Box>

      {products.length === 0 ? (
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent sx={{ py: 7, textAlign: "center" }}>
            <Typography sx={{fontWeight:700}}>{t("emptyTitle")}</Typography>
            <Typography color="text.secondary" sx={{fontSize:13, mt:1}}>
              {t("emptyDescription")}
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
          {products.map((product) => (
            <Card key={product.id} variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" sx={{gap:2, alignItems:"center"}}>
                  <Box sx={{ width: 76, height: 76, position: "relative", flexShrink: 0 }}>
                    <Image src={product.image} alt={product.title} fill sizes="76px" style={{ objectFit: "contain" }} />
                  </Box>
                  <Box flex={1} minWidth={0}>
                    <Typography sx={{fontWeight:700, fontSize:13}}>{product.title}</Typography>
                    <Typography sx={{fontWeight:800, fontSize:14, mt:1}}>
                      {formatPrice(product.price)} {t("rial")}
                    </Typography>
                    <Stack direction="row" sx={{gap:1, mt:1}}>
                      <Button size="small" variant="contained" startIcon={<ShoppingCartOutlined />}>
                        {t("addToCart")}
                      </Button>
                      <IconButton
                        size="small"
                        color="error"
                        aria-label={t("remove")}
                        onClick={() => setProducts((current) => current.filter((item) => item.id !== product.id))}
                      >
                        <DeleteOutlineOutlined fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Stack>
  );
}
