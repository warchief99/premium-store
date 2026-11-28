
"use client";

import { useState } from "react";
import {
  Box, Button, Card, CardContent, Chip, Stack, Typography,
} from "@mui/material";
import MarkEmailReadOutlined from "@mui/icons-material/MarkEmailReadOutlined";
import { useTranslations } from "next-intl";

type Message = {
  id: number;
  title: string;
  body: string;
  date: string;
  read: boolean;
};

const initialMessages: Message[] = [
  {
    id: 1,
    title: "پیگیری سفارش",
    body: "سفارش شما در حال آماده‌سازی برای ارسال است.",
    date: "2026/11/26",
    read: false,
  },
  {
    id: 2,
    title: "تخفیف ویژه",
    body: "برای خرید بعدی شما پیشنهاد ویژه‌ای در نظر گرفته‌ایم.",
    date: "2026/11/24",
    read: false,
  },
  {
    id: 3,
    title: "ثبت سفارش موفق",
    body: "سفارش شما با موفقیت ثبت شد.",
    date: "2026/11/18",
    read: true,
  },
];

export default function MessagesSection() {
  const t = useTranslations("profilePage.messagesPage");
  const [messages, setMessages] = useState(initialMessages);
  const unreadCount = messages.filter((message) => !message.read).length;

  const markRead = (id: number) =>
    setMessages((current) =>
      current.map((message) =>
        message.id === id ? { ...message, read: true } : message,
      ),
    );

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{alignItems:"center", justifyContent:"space-between", gap:2}}>
        <Box>
          <Typography variant="h6" sx={{fontWeight:800}}>{t("title")}</Typography>
          <Typography color="text.secondary" sx={{fontSize:13, mt:0.5}}>
            {t("description")}
          </Typography>
        </Box>
        <Chip color="primary" label={t("unreadCount", { count: unreadCount })} />
      </Stack>

      {messages.map((message) => (
        <Card
          key={message.id}
          variant="outlined"
          sx={{
            borderRadius: 3,
            borderColor: message.read ? "divider" : "primary.light",
            bgcolor: message.read ? "background.paper" : "action.hover",
          }}
        >
          <CardContent>
            <Stack direction="row" sx={{justifyContent:"space-between", gap:2}}>
              <Box sx={{flex:1}}>
                <Stack direction="row" sx={{alignItems:"center", gap:1, flexWrap:"wrap"}}>
                  <Typography sx={{fontWeight:800, fontSize:14}}>{message.title}</Typography>
                  {!message.read && <Chip size="small" color="primary" label={t("unread")} />}
                </Stack>
                <Typography sx={{fontSize:13, mt:1}} color="text.secondary" >
                  {message.body}
                </Typography>
                <Typography sx={{fontSize:11,mt:1.5}} color="text.disabled" >
                  {message.date}
                </Typography>
              </Box>

              {!message.read && (
                <Button
                  size="small"
                  startIcon={<MarkEmailReadOutlined />}
                  onClick={() => markRead(message.id)}
                  sx={{ alignSelf: "center", whiteSpace: "nowrap" }}
                >
                  {t("markRead")}
                </Button>
              )}
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
