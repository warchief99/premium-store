
"use client";

import { useState } from "react";
import {
  Alert, Box, Button, Card, CardContent, Grid, Stack, TextField, Typography,
} from "@mui/material";
import SaveOutlined from "@mui/icons-material/SaveOutlined";
import { useTranslations } from "next-intl";

export default function AccountSection() {
  const t = useTranslations("profilePage.accountPage");
  const [form, setForm] = useState({
    firstName: "حمید",
    lastName: "کیماسی سلخوری",
    phone: "09199881797",
    email: "",
    nationalCode: "",
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h6" sx={{fontWeight:800}}>{t("title")}</Typography>
        <Typography color="text.secondary" sx={{fontSize:13, mt:0.5}}>
          {t("description")}
        </Typography>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          {saved && <Alert severity="success" sx={{ mb: 2 }}>{t("saved")}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t("firstName")}
                  value={form.firstName}
                  onChange={(event) => handleChange("firstName", event.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t("lastName")}
                  value={form.lastName}
                  onChange={(event) => handleChange("lastName", event.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t("phone")}
                  value={form.phone}
                  onChange={(event) => handleChange("phone", event.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t("email")}
                  value={form.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  type="email"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t("nationalCode")}
                  value={form.nationalCode}
                  onChange={(event) => handleChange("nationalCode", event.target.value)}
                />
              </Grid>
            </Grid>

            <Stack direction="row" sx={{justifyContent:"flex-end", mt:3}}>
              <Button type="submit" variant="contained" startIcon={<SaveOutlined />} sx={{ borderRadius: 2 }}>
                {t("saveChanges")}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
}
