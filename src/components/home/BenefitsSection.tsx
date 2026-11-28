import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import {
  LocalShippingOutlined,
  VerifiedUserOutlined,
  SupportAgentOutlined,
  ReplayRounded,
} from "@mui/icons-material";

const benefits = [
  {
    icon: <LocalShippingOutlined />,
    title: "ارسال سریع",
    description: "تحویل سفارش در کوتاه‌ترین زمان",
  },
  {
    icon: <VerifiedUserOutlined />,
    title: "خرید مطمئن",
    description: "ضمانت اصالت و کیفیت محصولات",
  },
  {
    icon: <SupportAgentOutlined />,
    title: "پشتیبانی",
    description: "همراه شما در تمام مراحل خرید",
  },
  {
    icon: <ReplayRounded />,
    title: "بازگشت آسان",
    description: "امکان بازگشت کالا طبق شرایط فروشگاه",
  },
];

export default function BenefitsSection() {
  return (
    <Box sx={{ py: 5 }}>
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          {benefits.map((item) => (
            <Grid key={item.title} size={{ xs: 6, md: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, md: 3 },
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 3,
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2.5,
                    bgcolor: "primary.main",
                    color: "white",
                    "& svg": { fontSize: 25 },
                  }}
                >
                  {item.icon}
                </Box>

                <Box>
                  <Typography sx={{fontWeight:800}}>
                    {item.title}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 0.5, lineHeight: 1.8 }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}