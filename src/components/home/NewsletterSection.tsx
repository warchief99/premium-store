
"use client";

import { useState, type FormEvent } from "react";

import {
  Alert,
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { SendRounded } from "@mui/icons-material";
import { useTranslations } from "next-intl";

export default function NewsletterSection() {
  const t = useTranslations("HomePage.newsletter");

  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!validEmail) {
      setError(true);
      setSubmitted(false);
      return;
    }

    setError(false);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <Box sx={{ py: { xs: 4, md: 6 } }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            p: { xs: 2.5, sm: 4, md: 5 },
            borderRadius: 3,
            bgcolor: "action.hover",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 3,
          }}
        >
          <Box sx={{ width: "100%" }}>
            <Typography
              sx={{fontWeight:900,
              fontSize:{ xs: 19, sm: 23, md: 26 } }}
            >
              {t("title")}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
                fontSize: { xs: 12, sm: 14 },
                lineHeight: 2,
              }}
            >
              {t("description")}
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ width: "100%", maxWidth: 470 }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
            >
              <TextField
                fullWidth
                size="small"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError(false);
                  setSubmitted(false);
                }}
                placeholder={t("placeholder")}
                slotProps={{
                    input: {
                        "aria-label": t("placeholder")
                    }
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "background.paper",
                    borderRadius: 2,
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                endIcon={<SendRounded />}
                sx={{
                  minWidth: { xs: "100%", sm: 135 },
                  borderRadius: 2,
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                }}
              >
                {t("button")}
              </Button>
            </Stack>

            {error && (
              <Alert severity="error" sx={{ mt: 1.5 }}>
                {t("invalidEmail")}
              </Alert>
            )}

            {submitted && (
              <Alert severity="success" sx={{ mt: 1.5 }}>
                {t("success")}
              </Alert>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
