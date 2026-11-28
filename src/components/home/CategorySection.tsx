
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import Link from "next/link";
import { getTranslations } from "next-intl/server";

const categories = [
  { id: 1, icon: "🎧", title: "Electronics", color: "#EDE9FE", href: "/products?category=electronics" },
  { id: 2, icon: "👕", title: "Fashion", color: "#FCE7F3", href: "/products?category=fashion" },
  { id: 3, icon: "🏠", title: "Home", color: "#DCFCE7", href: "/products?category=home" },
  { id: 4, icon: "⌚", title: "Accessories", color: "#FEF3C7", href: "/products?category=accessories" },
];

export default async function CategorySection() {
  const t = await getTranslations("HomePage");

  return (
    <Box sx={{ py: { xs: 4, sm: 5, md: 6 } }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
          <Typography
            sx={{
              fontSize: { xs: 19, sm: 22, md: 25 },
              fontWeight: 900,
            }}
          >
            {t("categoriesTitle")}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mt: 1,
              fontSize: { xs: 12, sm: 13, md: 14 },
            }}
          >
            {t("categoriesDescription")}
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
         
        {categories.map((category) => (
          <Grid key={category.id} size={{ xs: 6, sm: 3 }}>
            <Link
              href={category.href}
              style={{
                display: "block",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  display: "flex",
                  flexDirection: { xs: "row", sm: "column" },
                  alignItems: "center",
                  justifyContent: { xs: "flex-start", sm: "center" },
                  gap: { xs: 1.5, sm: 1.5 },
                  p: { xs: 1.5, sm: 2.5, md: 3 },
                  minHeight: { xs: 82, sm: 145, md: 165 },
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2.5,
                  color: "inherit",
                  transition: "all .2s ease",
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: "action.hover",
                    transform: "translateY(-3px)",
                    boxShadow: "0 6px 18px rgba(0,0,0,.06)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: { xs: 48, sm: 72, md: 82 },
                    height: { xs: 48, sm: 72, md: 82 },
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: category.color,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Typography sx={{ fontSize: { xs: 23, sm: 32, md: 38 } }}>
                    {category.icon}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: 12, sm: 14, md: 15 },
                    textAlign: "center",
                  }}
                >
                  {t(`categoryNames.${category.title}`)}
                </Typography>
              </Paper>
            </Link>
          </Grid>
        ))}

        </Grid>
      </Container>
    </Box>
  );
}
