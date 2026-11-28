"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import {
  Alert,
  Avatar,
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
  IconButton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

import EditOutlined from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlined from "@mui/icons-material/DeleteOutlineOutlined";
import ThumbUpAltOutlined from "@mui/icons-material/ThumbUpAltOutlined";
import ThumbDownAltOutlined from "@mui/icons-material/ThumbDownAltOutlined";
import QuestionAnswerOutlined from "@mui/icons-material/QuestionAnswerOutlined";
import RateReviewOutlined from "@mui/icons-material/RateReviewOutlined";
import CheckCircleOutlineOutlined from "@mui/icons-material/CheckCircleOutlineOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";

type Review = {
  id: number;
  productName: string;
  productImage: string;
  rating: number;
  date: string;
  text: string;
  status: "approved" | "pending" | "rejected";
  likes: number;
  dislikes: number;
};

type Question = {
  id: number;
  productName: string;
  productImage: string;
  date: string;
  text: string;
  answer?: string;
  status: "answered" | "pending";
};

const initialReviews: Review[] = [
  {
    id: 1,
    productName: "Essence Mascara Lash Princess",
    productImage:
      "https://images.unsplash.com/photo-1631214540242-5a2f6b3e9e20?w=300",
    rating: 5,
    date: "2026/08/12",
    text: "کیفیت محصول واقعاً خوبه. ماندگاری بالایی داره و به‌راحتی روی مژه‌ها قرار می‌گیره. نسبت به قیمتش ارزش خرید بالایی داره.",
    status: "approved",
    likes: 12,
    dislikes: 1,
  },
  {
    id: 2,
    productName: "Eyeshadow Palette with Mirror",
    productImage:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300",
    rating: 4,
    date: "2026/09/03",
    text: "رنگ‌بندی خیلی جذابی داره. بسته‌بندی هم خوب بود. فقط انتظار داشتم ماندگاری رنگ‌ها کمی بیشتر باشه.",
    status: "pending",
    likes: 3,
    dislikes: 0,
  },
  {
    id: 3,
    productName: "Maybelline Fit Me Foundation",
    productImage:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300",
    rating: 3,
    date: "2026/10/18",
    text: "برای استفاده روزانه مناسبه، ولی برای پوست خشک بهتره قبلش از مرطوب‌کننده استفاده بشه.",
    status: "approved",
    likes: 7,
    dislikes: 2,
  },
];

const initialQuestions: Question[] = [
  {
    id: 1,
    productName: "Essence Mascara Lash Princess",
    productImage:
      "https://images.unsplash.com/photo-1631214540242-5a2f6b3e9e20?w=300",
    date: "2026/09/15",
    text: "آیا این محصول ضد آب هست؟",
    answer:
      "این مدل نسخه معمولی است. برای نسخه ضد آب، مدل Waterproof را بررسی کنید.",
    status: "answered",
  },
  {
    id: 2,
    productName: "Maybelline Fit Me Foundation",
    productImage:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300",
    date: "2026/10/21",
    text: "برای پوست چرب هم مناسب است؟",
    status: "pending",
  },
];

export default function CommentsSection() {
  const t = useTranslations("profilePage");

  const [tab, setTab] = useState(0);
  const [reviews, setReviews] = useState(initialReviews);
  const [questions, setQuestions] = useState(initialQuestions);

  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [editText, setEditText] = useState("");
  const [editRating, setEditRating] = useState(5);
  const [questionText, setQuestionText] = useState("");
  const [questionDialogOpen, setQuestionDialogOpen] = useState(false);
  const [success, setSuccess] = useState("");

  const approvedReviews = useMemo(
    () => reviews.filter((item) => item.status === "approved").length,
    [reviews]
  );

  const openEdit = (review: Review) => {
    setEditingReview(review);
    setEditText(review.text);
    setEditRating(review.rating);
  };

  const saveEdit = () => {
    if (!editingReview || !editText.trim()) return;

    setReviews((previous) =>
      previous.map((item) =>
        item.id === editingReview.id
          ? {
              ...item,
              text: editText.trim(),
              rating: editRating,
              status: "pending",
            }
          : item
      )
    );

    setEditingReview(null);
    setSuccess(t("commentsPage.reviewUpdated"));
  };

  const deleteReview = (id: number) => {
    setReviews((previous) => previous.filter((item) => item.id !== id));
  };

  const addQuestion = () => {
    if (!questionText.trim()) return;

    setQuestions((previous) => [
      {
        id: Date.now(),
        productName: t("commentsPage.sampleNewProduct"),
        productImage:
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300",
        date: new Intl.DateTimeFormat("en-CA").format(new Date()),
        text: questionText.trim(),
        status: "pending",
      },
      ...previous,
    ]);

    setQuestionText("");
    setQuestionDialogOpen(false);
    setSuccess(t("commentsPage.questionAdded"));
    setTab(1);
  };

  const statusColor = (status: Review["status"]) => {
    if (status === "approved") return "success";
    if (status === "pending") return "warning";
    return "error";
  };

  const statusLabel = (status: Review["status"]) =>
    t(`commentsPage.status.${status}`);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography sx={{fontWeight:800, fontSize:20}}>
          {t("menu.comments")}
        </Typography>
        <Typography color="text.secondary" sx={{fontSize:13, mt:0.5}}>
          {t("commentsPage.description")}
        </Typography>
      </Box>

      {success && (
        <Alert severity="success" onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {[
          {
            label: t("commentsPage.totalReviews"),
            value: reviews.length,
            icon: <RateReviewOutlined color="primary" />,
          },
          {
            label: t("commentsPage.approvedReviews"),
            value: approvedReviews,
            icon: <CheckCircleOutlineOutlined color="success" />,
          },
          {
            label: t("commentsPage.totalQuestions"),
            value: questions.length,
            icon: <QuestionAnswerOutlined color="primary" />,
          },
        ].map((item) => (
          <Card key={item.label} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack spacing={1}>
                {item.icon}
                <Typography color="text.secondary" sx={{fontSize:12}}>
                  {item.label}
                </Typography>
                <Typography fontSize={24} fontWeight={800}>
                  {item.value}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <Box
          sx={{
            px: 2,
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <Tabs
            value={tab}
            onChange={(_, value) => setTab(value)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label={t("commentsPage.myReviews")} />
            <Tab label={t("commentsPage.myQuestions")} />
          </Tabs>
        </Box>

        <CardContent>
          {tab === 0 && (
            <Stack spacing={2}>
              {reviews.length === 0 ? (
                <Typography color="text.secondary" textAlign="center" py={4}>
                  {t("commentsPage.noReviews")}
                </Typography>
              ) : (
                reviews.map((review) => (
                  <Card
                    key={review.id}
                    variant="outlined"
                    sx={{ borderRadius: 2.5 }}
                  >
                    <CardContent>
                      <Stack spacing={2}>
                        <Stack
                          direction="row"
                          sx={{alignItems:"center"}}
                          spacing={1.5}
                        >
                          <Avatar
                            variant="rounded"
                            src={review.productImage}
                            alt={review.productName}
                            sx={{ width: 64, height: 64 }}
                          />

                          <Box sx={{flex:1, minWidth:0}}>
                            <Typography sx={{fontWeight:700, fontSize:14}}>
                              {review.productName}
                            </Typography>
                            <Typography
                              color="text.secondary"
                              sx={{fontSize:12}}
                              mt={0.5}
                            >
                              {review.date}
                            </Typography>
                            <Stack direction="row" spacing={0.3} sx={{mt:0.5}}>
                              {Array.from({ length: 5 }).map((_, index) => (
                                <Typography
                                  key={index}
                                  color={
                                    index < review.rating
                                      ? "warning.main"
                                      : "text.disabled"
                                  }
                                  sx={{fontSize:17}}
                                >
                                  ★
                                </Typography>
                              ))}
                            </Stack>
                          </Box>

                          <Chip
                            size="small"
                            color={statusColor(review.status)}
                            label={statusLabel(review.status)}
                          />
                        </Stack>

                        <Divider />

                        <Typography sx={{fontSize:13, lineHeight:2}}>
                          {review.text}
                        </Typography>

                        <Stack
                          direction="row"
                          sx={{alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:1}}
                        >
                          <Stack direction="row" spacing={1.5}>
                            <Stack direction="row" sx={{alignItems:"center"}} spacing={0.5}>
                              <ThumbUpAltOutlined
                                sx={{ fontSize: 17, color: "text.secondary" }}
                              />
                              <Typography sx={{fontSize:12}} color="text.secondary">
                                {review.likes}
                              </Typography>
                            </Stack>

                            <Stack direction="row" sx={{alignItems:"center"}} spacing={0.5}>
                              <ThumbDownAltOutlined
                                sx={{ fontSize: 17, color: "text.secondary" }}
                              />
                              <Typography sx={{fontSize:12}} color="text.secondary">
                                {review.dislikes}
                              </Typography>
                            </Stack>
                          </Stack>

                          <Stack direction="row" spacing={0.5}>
                            <Button
                              size="small"
                              startIcon={<EditOutlined />}
                              onClick={() => openEdit(review)}
                            >
                              {t("commentsPage.edit")}
                            </Button>

                            <Button
                              size="small"
                              color="error"
                              startIcon={<DeleteOutlineOutlined />}
                              onClick={() => deleteReview(review.id)}
                            >
                              {t("commentsPage.delete")}
                            </Button>
                          </Stack>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                ))
              )}
            </Stack>
          )}

          {tab === 1 && (
            <Stack spacing={2}>
              <Stack
                direction="row"
                sx={{
                alignItems:"center",
                justifyContent:"space-between",
                gap:1,}}
              >
                <Typography sx={{fontWeight:700}}>
                  {t("commentsPage.questionsTitle")}
                </Typography>

                <Button
                  size="small"
                  variant="contained"
                  startIcon={<QuestionAnswerOutlined />}
                  onClick={() => setQuestionDialogOpen(true)}
                >
                  {t("commentsPage.addQuestion")}
                </Button>
              </Stack>

              {questions.length === 0 ? (
                <Typography color="text.secondary" sx={{py:4,textAlign:"center"}}>
                  {t("commentsPage.noQuestions")}
                </Typography>
              ) : (
                questions.map((question) => (
                  <Card
                    key={question.id}
                    variant="outlined"
                    sx={{ borderRadius: 2.5 }}
                  >
                    <CardContent>
                      <Stack spacing={2}>
                        <Stack direction="row" sx={{alignItems:"center"}} spacing={1.5}>
                          <Avatar
                            variant="rounded"
                            src={question.productImage}
                            alt={question.productName}
                            sx={{ width: 58, height: 58 }}
                          />

                          <Box flex={1}>
                            <Typography sx={{fontSize:14, fontWeight:7002}}>
                              {question.productName}
                            </Typography>
                            <Typography color="text.secondary" sx={{fontSize:12}}>
                              {question.date}
                            </Typography>
                          </Box>

                          <Chip
                            size="small"
                            color={
                              question.status === "answered"
                                ? "success"
                                : "warning"
                            }
                            label={t(
                              `commentsPage.questionStatus.${question.status}`
                            )}
                          />
                        </Stack>

                        <Divider />

                        <Stack direction="row" spacing={1}>
                          <QuestionAnswerOutlined
                            color="primary"
                            fontSize="small"
                          />
                          <Box>
                            <Typography sx={{fontSize:13, fontWeight:700}}>
                              {t("commentsPage.questionLabel")}
                            </Typography>
                            <Typography sx={{fontSize:13, lineHeight:2,mt:0.5}}>
                              {question.text}
                            </Typography>
                          </Box>
                        </Stack>

                        {question.answer && (
                          <Box
                            sx={{
                              bgcolor: "action.hover",
                              borderRadius: 2,
                              p: 2,
                            }}
                          >
                            <Typography
                              sx={{fontSize:12,fontWeight:700,mb:0.5}}
                              color="success.main"

                            >
                              {t("commentsPage.answerLabel")}
                            </Typography>
                            <Typography sx={{fontSize:13, lineHeight:2}}>
                              {question.answer}
                            </Typography>
                          </Box>
                        )}
                      </Stack>
                    </CardContent>
                  </Card>
                ))
              )}
            </Stack>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(editingReview)}
        onClose={() => setEditingReview(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("commentsPage.editReview")}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Typography fontSize={13}>
              {t("commentsPage.rating")}
            </Typography>

            <Stack direction="row" spacing={0.5}>
              {Array.from({ length: 5 }).map((_, index) => (
                <IconButton
                  key={index}
                  onClick={() => setEditRating(index + 1)}
                  size="small"
                  aria-label={`${index + 1}`}
                >
                  <Typography
                    color={
                      index < editRating ? "warning.main" : "text.disabled"
                    }
                    fontSize={26}
                  >
                    ★
                  </Typography>
                </IconButton>
              ))}
            </Stack>

            <TextField
              fullWidth
              multiline
              minRows={4}
              label={t("commentsPage.reviewText")}
              value={editText}
              onChange={(event) => setEditText(event.target.value)}
            />

            <Alert severity="info">
              {t("commentsPage.editNotice")}
            </Alert>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button color="inherit" onClick={() => setEditingReview(null)}>
            {t("cancel")}
          </Button>
          <Button variant="contained" onClick={saveEdit}>
            {t("save")}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={questionDialogOpen}
        onClose={() => setQuestionDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("commentsPage.addQuestion")}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            minRows={4}
            sx={{ mt: 1 }}
            label={t("commentsPage.questionText")}
            value={questionText}
            onChange={(event) => setQuestionText(event.target.value)}
          />
          <Alert severity="info" sx={{ mt: 2 }}>
            {t("commentsPage.questionNotice")}
          </Alert>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button color="inherit" onClick={() => setQuestionDialogOpen(false)}>
            {t("cancel")}
          </Button>
          <Button
            variant="contained"
            onClick={addQuestion}
            disabled={!questionText.trim()}
          >
            {t("commentsPage.submitQuestion")}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}