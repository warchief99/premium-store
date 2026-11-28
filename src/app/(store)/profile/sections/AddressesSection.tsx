"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  IconButton,
  Stack,
  TextField,
  Typography,
  Checkbox,
} from "@mui/material";

import AddOutlined from "@mui/icons-material/AddOutlined";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlined from "@mui/icons-material/DeleteOutlineOutlined";

type Address = {
  id: number;
  recipientName: string;
  phone: string;
  province: string;
  city: string;
  postalCode: string;
  address: string;
  isDefault: boolean;
};

type AddressForm = Omit<Address, "id">;

const emptyForm: AddressForm = {
  recipientName: "",
  phone: "",
  province: "",
  city: "",
  postalCode: "",
  address: "",
  isDefault: false,
};

export default function AddressesSection() {
  const t = useTranslations("profilePage");

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      recipientName: "حمید کیماسی سلخوری",
      phone: "09199881797",
      province: "تهران",
      city: "تهران",
      postalCode: "1234567890",
      address: "تهران، خیابان نمونه، کوچه اول، پلاک ۱۰",
      isDefault: true,
    },
  ]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<AddressForm>(emptyForm);
  const [error, setError] = useState("");

  const openAddDialog = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      isDefault: addresses.length === 0,
    });
    setError("");
    setDialogOpen(true);
  };

  const openEditDialog = (address: Address) => {
    setEditingId(address.id);

    setForm({
      recipientName: address.recipientName,
      phone: address.phone,
      province: address.province,
      city: address.city,
      postalCode: address.postalCode,
      address: address.address,
      isDefault: address.isDefault,
    });

    setError("");
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleChange = (field: keyof AddressForm, value: string | boolean) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (
      !form.recipientName.trim() ||
      !form.phone.trim() ||
      !form.province.trim() ||
      !form.city.trim() ||
      !form.postalCode.trim() ||
      !form.address.trim()
    ) {
      setError(t("addressForm.requiredError"));
      return;
    }

    if (!/^09\d{9}$/.test(form.phone.trim())) {
      setError(t("addressForm.phoneError"));
      return;
    }

    if (!/^\d{10}$/.test(form.postalCode.trim())) {
      setError(t("addressForm.postalCodeError"));
      return;
    }

    setAddresses((previous) => {
      let updated: Address[];

      if (editingId !== null) {
        updated = previous.map((item) =>
          item.id === editingId
            ? { ...form, id: editingId }
            : item
        );
      } else {
        updated = [
          ...previous,
          {
            ...form,
            id: Date.now(),
          },
        ];
      }

      if (form.isDefault) {
        updated = updated.map((item) => ({
          ...item,
          isDefault: item.id === (editingId ?? updated[updated.length - 1].id),
        }));
      } else if (!updated.some((item) => item.isDefault) && updated.length > 0) {
        updated[0].isDefault = true;
      }

      return updated;
    });

    closeDialog();
  };

  const handleDelete = (id: number) => {
    setAddresses((previous) => {
      const updated = previous.filter((item) => item.id !== id);

      if (previous.find((item) => item.id === id)?.isDefault && updated.length) {
        updated[0].isDefault = true;
      }

      return updated;
    });
  };

  const handleSetDefault = (id: number) => {
    setAddresses((previous) =>
      previous.map((item) => ({
        ...item,
        isDefault: item.id === id,
      }))
    );
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction="row"
        sx={{
            alignItems:"center",
            justifyContent:"space-between",
            gap:2
        }}
      >
        <Box>
          <Typography sx={{fontWeight:800, fontSize:20}}>
            {t("menu.addresses")}
          </Typography>

          <Typography color="text.secondary" sx={{mt:0.5, fontSize:13}}>
            {t("addressDescription")}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddOutlined />}
          onClick={openAddDialog}
          sx={{ borderRadius: 2, whiteSpace: "nowrap" }}
        >
          {t("addAddress")}
        </Button>
      </Stack>

      {addresses.length === 0 ? (
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent>
            <Stack alignItems="center" spacing={2} py={4}>
              <LocationOnOutlined
                color="action"
                sx={{ fontSize: 48 }}
              />

              <Typography sx={{fontWeight:700}}>
                {t("emptyAddresses")}
              </Typography>

              <Typography color="text.secondary" sx={{fontSize:13}}>
                {t("emptyAddressesDescription")}
              </Typography>

              <Button
                variant="contained"
                startIcon={<AddOutlined />}
                onClick={openAddDialog}
              >
                {t("addFirstAddress")}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      ) : (
        <Stack spacing={2}>
          {addresses.map((item) => (
            <Card
              key={item.id}
              variant="outlined"
              sx={{ borderRadius: 3 }}
            >
              <CardContent>
                <Stack spacing={2}>
                  <Stack
                    direction="row"
                    sx={{
                        alignItems:"center",
                        justifyContent:"space-between",
                        gap:1
                    }}
                  >
                    <Stack direction="row" sx={{alignItems:"center",gap:1}}>
                      <LocationOnOutlined color="primary" />

                      <Typography sx={{fontWeight:700}}>
                        {item.recipientName}
                      </Typography>
                    </Stack>

                    {item.isDefault && (
                      <Chip
                        label={t("defaultAddress")}
                        color="success"
                        size="small"
                      />
                    )}
                  </Stack>

                  <Typography color="text.secondary" sx={{fontSize:13}}>
                    {item.province}، {item.city}
                  </Typography>

                  <Typography  sx={{fontSize:14,lineHeight:2}}>
                    {item.address}
                  </Typography>

                  <Divider />

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                        alignItems:{ xs: "stretch", sm: "center" },
                        justifyContent:"space-between",
                        gap:1.5
                    }}
                  >
                    <Stack spacing={0.5}>
                      <Typography  sx={{fontSize:13}}>
                        {t("addressForm.recipient")}: {item.recipientName}
                      </Typography>

                      <Typography color="text.secondary"  sx={{fontSize:13}}>
                        {t("addressForm.phone")}: {item.phone}
                      </Typography>

                      <Typography color="text.secondary"  sx={{fontSize:13}}>
                        {t("addressForm.postalCode")}: {item.postalCode}
                      </Typography>
                    </Stack>

                    <Stack
                      direction="row"
                      sx={{
                        alignItems:"center",
                        gap:1
                      }}
                    >
                      {!item.isDefault && (
                        <Button
                          size="small"
                          onClick={() => handleSetDefault(item.id)}
                        >
                          {t("setDefault")}
                        </Button>
                      )}

                      <IconButton
                        color="primary"
                        onClick={() => openEditDialog(item)}
                        aria-label={t("editAddress")}
                      >
                        <EditOutlined />
                      </IconButton>

                      <IconButton
                        color="error"
                        onClick={() => handleDelete(item.id)}
                        aria-label={t("deleteAddress")}
                      >
                        <DeleteOutlineOutlined />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
        scroll="paper"
      >
        <DialogTitle fontWeight={800}>
          {editingId !== null
            ? t("editAddress")
            : t("addAddress")}
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            <TextField
              fullWidth
              required
              label={t("addressForm.recipient")}
              value={form.recipientName}
              onChange={(event) =>
                handleChange("recipientName", event.target.value)
              }
            />

            <TextField
              fullWidth
              required
              label={t("addressForm.phone")}
              value={form.phone}
              onChange={(event) =>
                handleChange("phone", event.target.value)
              }
              inputProps={{ inputMode: "numeric", maxLength: 11 }}
            />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                required
                label={t("addressForm.province")}
                value={form.province}
                onChange={(event) =>
                  handleChange("province", event.target.value)
                }
              />

              <TextField
                fullWidth
                required
                label={t("addressForm.city")}
                value={form.city}
                onChange={(event) =>
                  handleChange("city", event.target.value)
                }
              />
            </Stack>

            <TextField
              fullWidth
              required
              label={t("addressForm.postalCode")}
              value={form.postalCode}
              onChange={(event) =>
                handleChange("postalCode", event.target.value)
              }
              inputProps={{ inputMode: "numeric", maxLength: 10 }}
            />

            <TextField
              fullWidth
              required
              multiline
              minRows={3}
              label={t("addressForm.fullAddress")}
              value={form.address}
              onChange={(event) =>
                handleChange("address", event.target.value)
              }
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={form.isDefault}
                  onChange={(event) =>
                    handleChange("isDefault", event.target.checked)
                  }
                />
              }
              label={t("addressForm.makeDefault")}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={closeDialog} color="inherit">
            {t("cancel")}
          </Button>

          <Button variant="contained" onClick={handleSave}>
            {t("saveAddress")}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}