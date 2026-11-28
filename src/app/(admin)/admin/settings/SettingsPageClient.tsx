"use client";

import { useState } from "react";

import {
  Box,
  Button,
  Divider,
  FormControlLabel,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

import SaveOutlined from "@mui/icons-material/SaveOutlined";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";
import NotificationsOutlined from "@mui/icons-material/NotificationsOutlined";
import PublicOutlined from "@mui/icons-material/PublicOutlined";
import { useLocale, useTranslations } from "next-intl";

export default function SettingsPageClient() {
  const t = useTranslations("settingsPage");
  const locale = useLocale();
  const [storeName, setStoreName] = useState("NOVA Store");
  const [email, setEmail] = useState("info@nova.com");
  const [phone, setPhone] = useState("+98 912 000 0000");
  const [address, setAddress] = useState("تهران، ایران");

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [orderNotifications, setOrderNotifications] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // فعلاً فقط نمایش موفقیت؛ هنوز API ذخیره‌سازی نداریم.
    setSaved(true);
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h5" sx={{fontWeight:800}}>
          { t('title')}
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.7}>
         {t('description')}
        </Typography>
      </Box>

      {saved && (
        <Alert severity="success" onClose={() => setSaved(false)}>
            {t('saved')}
        </Alert>
      )}

      {/* Store information */}
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
        <Stack direction="row" sx={{alignItems:"center",mb:2.5,gap:1.5}}>
          <StorefrontOutlined color="primary" />
          <Box>
            <Typography sx={{fontWeight:800}}>{t('general')}</Typography>
            <Typography variant="caption" color="text.secondary">
             {t('generalDescription')}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ mb: 2.5 }} />

        <Stack spacing={2}>
          <TextField
            label={t('storeName')}
            value={storeName}
            onChange={(event) => setStoreName(event.target.value)}
            fullWidth
          />

          <TextField
            label={t('email')}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            fullWidth
          />

          <TextField
            label={t('phone')}
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            fullWidth
          />

          <TextField
            label={t('address')}
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            fullWidth
            multiline
            minRows={2}
          />
        </Stack>
      </Paper>

      {/* Notifications */}
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
        <Stack direction="row" sx={{alignItems:"center",gap:1.5,mb:2.5}}>
          <NotificationsOutlined color="primary" />
          <Box>
            <Typography sx={{fontWeight:800}}>{t('notifications')}</Typography>
            <Typography variant="caption" color="text.secondary">
             {t('notificationsDescription')}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        <Stack spacing={1}>
          <FormControlLabel
            control={
              <Switch
                checked={emailNotifications}
                onChange={(event) =>
                  setEmailNotifications(event.target.checked)
                }
              />
            }
            label={t('emailNotificationsDescription')}
          />

          <FormControlLabel
            control={
              <Switch
                checked={orderNotifications}
                onChange={(event) =>
                  setOrderNotifications(event.target.checked)
                }
              />
            }
            label={t('orderNotificationsDescription')}
          />
        </Stack>
      </Paper>

      {/* Store status */}
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
        <Stack direction="row" sx={{alignItems:"center",gap:1.5,mb:2.5}}>
          <PublicOutlined color="primary" />
          <Box>
            <Typography sx={{fontWeight:800}}>{t('storeStatus')}</Typography>
            <Typography variant="caption" color="text.secondary">
             {t('storeStatusDescription')}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        <FormControlLabel
          control={
            <Switch
              checked={maintenanceMode}
              onChange={(event) =>
                setMaintenanceMode(event.target.checked)
              }
              color="warning"
            />
          }
          label={t('maintenanceDescription')}
        />

        <Typography variant="caption" color="text.secondary" display="block">
         {t('maintenanceNotice')}
        </Typography>
      </Paper>

      <Stack direction="row" sx={{justifyContent:"flex-end"}}>
        <Button
          variant="contained"
          startIcon={<SaveOutlined />}
          onClick={handleSave}
        >
         {t('save')}
        </Button>
      </Stack>
    </Stack>
  );
}