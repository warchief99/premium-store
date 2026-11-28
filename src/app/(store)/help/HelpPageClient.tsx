"use client";

import { useMemo, useState } from "react";
import { useLocale } from "next-intl";

import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Paper,
  Stack,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
} from "@mui/material";

import {
  SearchRounded,
  ExpandMoreRounded,
  ShoppingBagOutlined,
  LocalShippingOutlined,
  PaymentOutlined,
  SupportAgentOutlined,
  ContactSupportOutlined,
} from "@mui/icons-material";

type FAQItem = {
  question: string;
  answer: string;
  category: string;
};

export default function HelpPageClient() {
  const locale = useLocale();
  const isFa = locale === "fa";

  const [search, setSearch] = useState("");

  const content = isFa
    ? {
        title: "چطور می‌تونیم کمکتون کنیم؟",
        subtitle:
          "پاسخ سوالات خود درباره سفارش، پرداخت و ارسال را پیدا کنید.",
        search: "جستجو در سوالات متداول...",
        faqTitle: "سوالات متداول",
        contactTitle: "هنوز سوالی دارید؟",
        contactDescription:
          "تیم پشتیبانی ما آماده پاسخگویی به سوالات شماست.",
        contactButton: "تماس با پشتیبانی",
        categories: [
          "همه سوالات",
          "سفارش",
          "ارسال",
          "پرداخت",
        ],
        empty: "سوالی پیدا نشد",
        emptyDescription:
          "عبارت دیگری را جستجو کنید یا دسته‌بندی را تغییر دهید.",
        clear: "پاک کردن جستجو",
        cards: [
          {
            title: "ثبت و پیگیری سفارش",
            description:
              "راهنمای خرید و مشاهده وضعیت سفارش",
          },
          {
            title: "ارسال و تحویل",
            description:
              "اطلاعات مربوط به روش‌ها و زمان ارسال",
          },
          {
            title: "پرداخت و بازگشت وجه",
            description:
              "پاسخ سوالات مربوط به پرداخت سفارش",
          },
          {
            title: "ارتباط با ما",
            description:
              "راه‌های ارتباط با تیم پشتیبانی",
          },
        ],
      }
    : {
        title: "How can we help you?",
        subtitle:
          "Find answers about orders, payments, and delivery.",
        search: "Search frequently asked questions...",
        faqTitle: "Frequently Asked Questions",
        contactTitle: "Still need help?",
        contactDescription:
          "Our support team is ready to help you.",
        contactButton: "Contact support",
        categories: [
          "All questions",
          "Orders",
          "Shipping",
          "Payments",
        ],
        empty: "No questions found",
        emptyDescription:
          "Try another search term or change the category.",
        clear: "Clear search",
        cards: [
          {
            title: "Orders & tracking",
            description:
              "Learn how to place and track an order",
          },
          {
            title: "Shipping & delivery",
            description:
              "Shipping methods and delivery information",
          },
          {
            title: "Payments & refunds",
            description:
              "Answers about payments and refunds",
          },
          {
            title: "Contact us",
            description:
              "Get in touch with our support team",
          },
        ],
      };

  const faqItems: FAQItem[] = isFa
    ? [
        {
          category: "سفارش",
          question: "چطور می‌توانم سفارش ثبت کنم؟",
          answer:
            "محصول موردنظر را انتخاب کنید، آن را به سبد خرید اضافه کنید و پس از بررسی سفارش، مراحل پرداخت را انجام دهید.",
        },
        {
          category: "سفارش",
          question: "چطور سفارش خود را پیگیری کنم؟",
          answer:
            "پس از ورود به حساب کاربری، از بخش سفارش‌های من می‌توانید وضعیت سفارش‌های خود را مشاهده کنید.",
        },
        {
          category: "ارسال",
          question: "سفارش چه زمانی به دستم می‌رسد؟",
          answer:
            "زمان تحویل به شهر مقصد و روش ارسال بستگی دارد. زمان تقریبی تحویل در مرحله ثبت سفارش نمایش داده می‌شود.",
        },
        {
          category: "ارسال",
          question: "آیا امکان تغییر آدرس پس از ثبت سفارش وجود دارد؟",
          answer:
            "در صورت آماده نشدن سفارش برای ارسال، می‌توانید با پشتیبانی تماس بگیرید و درخواست تغییر آدرس ثبت کنید.",
        },
        {
          category: "پرداخت",
          question: "چه روش‌هایی برای پرداخت وجود دارد؟",
          answer:
            "روش‌های پرداخت در مرحله نهایی سفارش نمایش داده می‌شوند. در این نسخه نمایشی، پرداخت واقعی فعال نیست.",
        },
        {
          category: "پرداخت",
          question: "در صورت لغو سفارش، مبلغ چه زمانی برمی‌گردد؟",
          answer:
            "پس از تأیید لغو سفارش، بازگشت وجه طبق روش پرداخت و قوانین سرویس پرداخت انجام می‌شود.",
        },
      ]
    : [
        {
          category: "Orders",
          question: "How do I place an order?",
          answer:
            "Choose a product, add it to your cart, review your order, and complete the checkout process.",
        },
        {
          category: "Orders",
          question: "How can I track my order?",
          answer:
            "Sign in to your account and open My Orders to check the status of your orders.",
        },
        {
          category: "Shipping",
          question: "When will my order arrive?",
          answer:
            "Delivery time depends on your destination and shipping method. An estimated delivery date is shown during checkout.",
        },
        {
          category: "Shipping",
          question: "Can I change my delivery address?",
          answer:
            "If your order has not been shipped, contact support to request an address change.",
        },
        {
          category: "Payments",
          question: "Which payment methods are available?",
          answer:
            "Available payment methods are shown during checkout. Real payments are not enabled in this demo.",
        },
        {
          category: "Payments",
          question: "When will I receive my refund?",
          answer:
            "After cancellation is approved, the refund is processed according to your payment method and provider.",
        },
      ];

  const [selectedCategory, setSelectedCategory] =
    useState(content.categories[0]);

  const filteredFAQs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqItems.filter((item) => {
      const matchesCategory =
        selectedCategory === content.categories[0] ||
        item.category === selectedCategory;

      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory, isFa]);

  const categoryIcons = [
    <ShoppingBagOutlined key="orders" />,
    <LocalShippingOutlined key="shipping" />,
    <PaymentOutlined key="payments" />,
    <SupportAgentOutlined key="support" />,
  ];

  return (
    <Box
      sx={{
        minHeight: "70vh",
        pb: { xs: 6, md: 10 },
      }}
    >
      {/* Hero */}
      <Box
        sx={{
          py: { xs: 6, md: 9 },
          px: 2,
          textAlign: "center",
          color: "#fff",
          background:
            "linear-gradient(135deg, #EF4056 0%, #D92F49 55%, #B91F3A 100%)",
        }}
      >
        <Container maxWidth="md">
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 4,
              bgcolor: "rgba(255,255,255,.16)",
              display: "grid",
              placeItems: "center",
              mx: "auto",
              mb: 2.5,
            }}
          >
            <ContactSupportOutlined
              sx={{ fontSize: 34 }}
            />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight:900,
              fontSize: {
                xs: 27,
                md: 40,
              },
              mb: 1.5,
            }}
          >
            {content.title}
          </Typography>

          <Typography
            sx={{
              opacity: 0.9,
              lineHeight: 1.9,
              mb: 3.5,
            }}
          >
            {content.subtitle}
          </Typography>

          <TextField
            fullWidth
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder={content.search}
            sx={{
              maxWidth: 620,
              bgcolor: "#fff",
              borderRadius: 3,
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                color: "#222",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRounded
                      sx={{ color: "#777" }}
                    />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Help categories */}
        <Grid
          container
          spacing={2}
          sx={{
            mt: { xs: -3, md: -4 },
            mb: 6,
            position: "relative",
          }}
        >
          {content.cards.map((card, index) => (
            <Grid
              key={card.title}
              size={{ xs: 6, md: 3 }}
            >
              <Paper
                elevation={0}
                sx={{
                  height: "100%",
                  p: { xs: 2, md: 3 },
                  borderRadius: 4,
                  border: "1px solid",
                  borderColor: "divider",
                  textAlign: "center",
                  transition: "all .2s",
                  "&:hover": {
                    borderColor: "primary.main",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    mx: "auto",
                    mb: 1.5,
                    borderRadius: 3,
                    bgcolor: "primary.light",
                    color: "primary.main",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {categoryIcons[index]}
                </Box>

                <Typography
                  sx={{ mb: 0.8,fontWeight:800 }}
                >
                  {card.title}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ lineHeight: 1.8 }}
                >
                  {card.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* FAQ */}
        <Box sx={{ maxWidth: 850, mx: "auto" }}>
          <Typography
            variant="h5"
            sx={{ mb: 3,fontWeight:900 }}
          >
            {content.faqTitle}
          </Typography>

          <Stack
            direction="row"
            sx={{ mb: 3, flexWrap:"wrap",gap:1 }}
          >
            {content.categories.map((category) => (
              <Button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                variant={
                  selectedCategory === category
                    ? "contained"
                    : "outlined"
                }
                color={
                  selectedCategory === category
                    ? "primary"
                    : "inherit"
                }
                sx={{
                  borderRadius: 5,
                  fontWeight: 700,
                  borderColor: "divider",
                }}
              >
                {category}
              </Button>
            ))}
          </Stack>

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item, index) => (
              <Accordion
                key={item.question}
                elevation={0}
                disableGutters
                sx={{
                  mb: 1.5,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "14px !important",
                  "&::before": {
                    display: "none",
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreRounded />}
                  sx={{
                    px: 2.5,
                    py: 0.5,
                    fontWeight: 700,
                  }}
                >
                  <Typography sx={{fontWeight:700}}>
                    {item.question}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails
                  sx={{
                    px: 2.5,
                    pt: 0,
                    pb: 2.5,
                  }}
                >
                  <Typography
                    color="text.secondary"
                    sx={{ lineHeight: 2 }}
                  >
                    {item.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))
          ) : (
            <Paper
              elevation={0}
              sx={{
                p: 4,
                textAlign: "center",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 4,
              }}
            >
              <Typography
                sx={{ mb: 1,fontWeight:800 }}
              >
                {content.empty}
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                {content.emptyDescription}
              </Typography>

              <Button
                variant="outlined"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory(
                    content.categories[0]
                  );
                }}
              >
                {content.clear}
              </Button>
            </Paper>
          )}
        </Box>

        {/* Contact support */}
        <Paper
          elevation={0}
          sx={{
            mt: 7,
            p: { xs: 3, md: 5 },
            borderRadius: 5,
            bgcolor: "primary.main",
            color: "primary.contrastText",
            textAlign: "center",
          }}
        >
          <SupportAgentOutlined
            sx={{ fontSize: 42, mb: 1 }}
          />

          <Typography
            variant="h5"
            sx={{ mb: 1,fontWeight:900 }}
          >
            {content.contactTitle}
          </Typography>

          <Typography
            sx={{
              opacity: 0.9,
              mb: 3,
            }}
          >
            {content.contactDescription}
          </Typography>

          <Button
            component="a"
            href="mailto:support@example.com"
            variant="contained"
            sx={{
              bgcolor: "#fff",
              color: "primary.main",
              "&:hover": {
                bgcolor: "#f5f5f5",
              },
            }}
          >
            {content.contactButton}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}