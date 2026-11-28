
import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";

import {
  LocalShippingOutlined,
  VerifiedUserOutlined,
  SupportAgentOutlined,
  ReplayOutlined,
} from "@mui/icons-material";

import { getTranslations } from "next-intl/server";

const benefits = [
  {
    id: 1,
    icon: LocalShippingOutlined,
    title: "benefits.shipping.title",
    description: "benefits.shipping.description",
  },
  {
    id: 2,
    icon: VerifiedUserOutlined,
    title: "benefits.original.title",
    description: "benefits.original.description",
  },
  {
    id: 3,
    icon: SupportAgentOutlined,
    title: "benefits.support.title",
    description: "benefits.support.description",
  },
  {
    id: 4,
    icon: ReplayOutlined,
    title: "benefits.return.title",
    description: "benefits.return.description",
  },
];

export default async function BenefitsSection() {
  const t = await getTranslations("HomePage");

  return (
    <Box sx={{ py: { xs: 4, md: 5 } }}>
      <Container maxWidth="xl">
        <Grid
          container
          spacing={{ xs: 1, sm: 2 }}
          sx={{
            p: { xs: 1.5, sm: 2.5, md: 3 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <Grid
                key={benefit.id}
                size={{ xs: 6, md: 3 }}
              >
                <Box
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: "center",
                    textAlign: { xs: "center", sm: "start" },
                    gap: { xs: 1, sm: 1.5 },
                    p: { xs: 1, sm: 1.5 },
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 42, sm: 50 },
                      height: { xs: 42, sm: 50 },
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2,
                      bgcolor: "action.hover",
                      color: "primary.main",
                    }}
                  >
                    <Icon sx={{ fontSize: { xs: 23, sm: 27 } }} />
                  </Box>

                  <Box>
                    <Typography
                    sx={{
                      fontWeight:800,
                      fontSize:{ xs: 11, sm: 13, md: 14 } }}
                    >
                      {t(benefit.title)}
                    </Typography>

                    <Typography
                      color="text.secondary"
                      sx={{
                        mt: 0.5,
                        fontSize: { xs: 10, sm: 11, md: 12 },
                        lineHeight: 1.8,
                      }}
                    >
                      {t(benefit.description)}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
