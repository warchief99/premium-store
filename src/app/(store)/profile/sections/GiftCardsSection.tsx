
"use client";

import { useState } from "react";
import {
  Box, Button, Card, CardContent, Dialog, DialogActions,
  DialogContent, DialogTitle, Stack, TextField, Typography,
} from "@mui/material";
import CardGiftcardOutlined from "@mui/icons-material/CardGiftcardOutlined";
import ContentCopyOutlined from "@mui/icons-material/ContentCopyOutlined";
import { useTranslations } from "next-intl";

type GiftCard = { id: number; code: string; amount: number; balance: number };

export default function GiftCardsSection() {
  const t = useTranslations("profilePage.giftCardsPage");
  const [cards, setCards] = useState<GiftCard[]>([
    { id: 1, code: "NOVA-****-2026", amount: 1000000, balance: 650000 },
    { id: 2, code: "NOVA-****-1405", amount: 500000, balance: 0 },
  ]);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price);

  const addCard = () => {
    if (!code.trim()) return;
    setCards((current) => [
      ...current,
      { id: Date.now(), code: code.trim(), amount: 0, balance: 0 },
    ]);
    setCode("");
    setOpen(false);
  };

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{justifyContent:"space-between", alignItems:"center", gap:2}}>
        <Box>
          <Typography variant="h6" sx={{fontWeight:800}}>{t("title")}</Typography>
          <Typography color="text.secondary" fontSize={13} mt={0.5}>
            {t("description")}
          </Typography>
        </Box>
        <Button variant="contained" onClick={() => setOpen(true)} sx={{ borderRadius: 2 }}>
          {t("addCard")}
        </Button>
      </Stack>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        {cards.map((card) => (
          <Card
            key={card.id}
            sx={{
              borderRadius: 3,
              color: "white",
              background: "linear-gradient(135deg, #7556c8, #b49ae9)",
              minHeight: 190,
            }}
          >
            <CardContent>
              <Stack direction="row" sx={{justifyContent:"space-between", alignItems:"center"}}>
                <CardGiftcardOutlined />
                <Typography sx={{fontWeight:800}}>{t("cardLabel")}</Typography>
              </Stack>

              <Typography sx={{fontSize:13, mt:3, letterSpacing: 1 }}>
                {card.code}
              </Typography>

              <Stack direction="row" sx={{justifyContent:"space-between", mt:2}}>
                <Box>
                  <Typography sx={{fontSize:11, opacity: 0.8 }}>{t("initialAmount")}</Typography>
                  <Typography sx={{fontWeight:800, fontSize:14}}>
                    {formatPrice(card.amount)} {t("rial")}
                  </Typography>
                </Box>
                <Box sx={{textAlign:"end"}}>
                  <Typography sx={{fontSize:11, opacity: 0.8 }}>{t("remainingBalance")}</Typography>
                  <Typography sx={{fontWeight:800, fontSize:14}}>
                    {formatPrice(card.balance)} {t("rial")}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{t("addCard")}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label={t("cardCode")}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>{t("cancel")}</Button>
          <Button variant="contained" onClick={addCard}>{t("submit")}</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
