import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import { getTranslations } from "next-intl/server";

const categories = [
  { id: 1, icon: "🎧", title: "Electronics", color: "#EDE9FE" },
  { id: 2, icon: "👕", title: "Fashion", color: "#FCE7F3" },
  { id: 3, icon: "🏠", title: "Home", color: "#DCFCE7" },
  { id: 4, icon: "⌚", title: "Accessories", color: "#FEF3C7" },
];

export default async function CategorySection() {
  const t = await getTranslations("HomePage");

  return (
    <Box sx={{ py: { xs: 7, md: 9 } }}>
      <Container maxWidth="xl">
        <Typography
          variant="h4"
          sx={{ fontSize: { xs: 24, md: 32 },fontWeight:900,textAlign:"center" }}
        >
          {t("categoriesTitle")}
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1, mb: 5,textAlign:"center" }}
        >
          {t("categoriesDescription")}
        </Typography>

        <Grid container spacing={2.5}>
          {categories.map((category) => (
            <Grid
              key={category.id}
              size={{ xs: 6, sm: 3 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  textAlign: "center",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 4,
                  textDecoration: "none",
                  color: "inherit",
                  transition: "all .2s ease",
                  cursor: "pointer",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    borderColor: "primary.main",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 76,
                    height: 76,
                    borderRadius: 3,
                    bgcolor: category.color,
                    display: "grid",
                    placeItems: "center",
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <Typography sx={{fontSize:36}}>
                    {category.icon}
                  </Typography>
                </Box>

                <Typography sx={{fontWeight:800}}>
                  {category.title}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}