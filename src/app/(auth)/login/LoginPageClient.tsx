
"use client";

import { useEffect ,useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";


import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Divider,
} from "@mui/material";

import {
  ShoppingBagOutlined,
  PhoneAndroidOutlined,
  ArrowBackOutlined,
  EditOutlined,
  LockOutlined,
  ArrowForwardOutlined
} from "@mui/icons-material";
type LoginStep = "identifier" | "otp";

export default function LoginPageClient() {
  const t = useTranslations("loginPage");
  const locale = useLocale();
  const isRTL = locale === "fa";

  const [step, setStep] = useState<LoginStep>("identifier");
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const isPhone = /^09\d{9}$/.test(identifier.trim());
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim());
  useEffect(() => {
    if (step !== "otp" || countdown <= 0) return;

    const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [step, countdown]);
  const handleIdentifierSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    if (!isPhone && !isEmail) {
      setError(t("invalidIdentifier"));
      return;
    }

    setLoading(true);

    try {
      // TODO: API ارسال کد تأیید
      // await sendOtp({ identifier });

      setStep("otp");
      setCountdown(60);
    } catch {
      setError(t("sendOtpError"));
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(otp)) {
      setError(t("invalidOtp"));
      return;
    }

    setLoading(true);

    try {
      // TODO: API تأیید کد
      // await verifyOtp({ identifier, code: otp });

      console.log("Verify OTP:", { identifier, otp });

      // TODO: ذخیره توکن و انتقال به صفحه اصلی
    } catch {
      setError(t("verifyOtpError"));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0 || resendLoading) return;

    setResendLoading(true);
    setError("");

    try {
      // TODO: API ارسال مجدد کد
      // await sendOtp({ identifier });

      setCountdown(60);
      setOtp("");
    } catch {
      setError(t("sendOtpError"));
    } finally {
      setResendLoading(false);
    }
  };

  const handleBack = () => {
    setStep("identifier");
    setOtp("");
    setError("");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 4,
      }}
    >
      <Container maxWidth="xs" disableGutters>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          {/* Logo */}
          <Stack spacing={1} sx={{ mb: 4,alignItems:"center" }}>
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 2,
                bgcolor: "primary.main",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShoppingBagOutlined sx={{ fontSize: 30 }} />
            </Box>

            <Typography
              variant="h5"
              color="primary.main"
              sx={{fontWeight:900,
              letterSpacing:1}}
            >
              NOVA
            </Typography>
          </Stack>

          {step === "identifier" ? (
            <>
              <Typography variant="h6" sx={{fontWeight:800, mb: 1 }}>
                {t("title")}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 3, lineHeight: 2 }}
              >
                {t("description")}
              </Typography>

              <Box component="form" onSubmit={handleIdentifierSubmit}>
                <Typography  variant="body2" sx={{fontWeight:700, mb: 1 }}>
                  {t("identifierLabel")}
                </Typography>

                <TextField
                  fullWidth
                  autoFocus
                  value={identifier}
                  onChange={(event) => {
                    setIdentifier(event.target.value);
                    setError("");
                  }}
                  placeholder={t("identifierPlaceholder")}
                  error={Boolean(error)}
                  helperText={error || " "}
                  autoComplete="username"
                    slotProps={{
                    input:{ 
                      dir: "auto",
                      startAdornment: (
                      <InputAdornment position="start">
                        <PhoneAndroidOutlined color="action" />
                      </InputAdornment>
                      ),
                     }

                    }}

                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 1.5,
                    },
                  }}
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  disabled={!identifier.trim() || loading}
                  endIcon={isRTL ? <ArrowBackOutlined />:<ArrowForwardOutlined />}
                  sx={{
                    mt: 1,
                    py: 1.4,
                    borderRadius: 1.5,
                    fontWeight: 800,
                    boxShadow: "none",
                  }}
                >
                  {loading ? t("loading") : t("continue")}
                </Button>
              </Box>
            </>
          ) : (
            <>
              <Typography variant="h6" sx={{fontWeight:800, mb: 1 }}>
                {t("otpTitle")}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2, lineHeight: 2 }}
              >
                {t("otpDescription")}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{
                  alignItems:"center",
                  bgcolor: "action.hover",
                  p: 1.5,
                  borderRadius: 1.5,
                  mb: 3,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ flex: 1, direction: "ltr", textAlign: "start",fontWeight:700 }}
                >
                  {identifier}
                </Typography>

                <IconButton
                  size="small"
                  onClick={handleBack}
                  aria-label={t("editIdentifier")}
                >
                  <EditOutlined fontSize="small" />
                </IconButton>
              </Stack>

              <Box component="form" onSubmit={handleOtpSubmit}>
                <Typography variant="body2" sx={{fontWeight:700, mb: 1 }}>
                  {t("otpLabel")}
                </Typography>

                <TextField
                  fullWidth
                  autoFocus
                  value={otp}
                  onChange={(event) => {
                    setOtp(event.target.value.replace(/\D/g, "").slice(0, 6));
                    setError("");
                  }}
                  placeholder="------"
                  error={Boolean(error)}
                  helperText={error || " "}
                  slotProps={{
                    input:{
                      maxLength: 6,
                      inputMode: "numeric",
                      autoComplete: "one-time-code",
                      dir: "ltr",
                      style: {
                        textAlign: "center",
                        letterSpacing: "12px",
                        fontSize: "22px",
                        fontWeight: 700,
                      },
                    }
                  
                  }}
                  slotProps={{
                    input:{
                      startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined color="action" />
                      </InputAdornment>
                    ),
                    }
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 1.5,
                    },
                  }}
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  disabled={otp.length !== 6 || loading}
                  sx={{
                    mt: 1,
                    py: 1.4,
                    borderRadius: 1.5,
                    fontWeight: 800,
                    boxShadow: "none",
                  }}
                >
                  {loading ? t("loading") : t("verify")}
                </Button>
              </Box>

              <Stack
                direction="row"
                spacing={0.5}
                sx={{ mt: 3 ,alignItems:"center",justifyContent:"center"}}
              >
                <Typography variant="body2" color="text.secondary">
                  {t("noCode")}
                </Typography>

                {countdown > 0 ? (
                  <Typography variant="body2" sx={{fontWeight:700}}>
                    {t("resendCountdown", { seconds: countdown })}
                  </Typography>
                ) : (
                  <Button
                    size="small"
                    onClick={handleResendOtp}
                    disabled={resendLoading}
                    sx={{ fontWeight: 700 }}
                  >
                    {resendLoading ? t("loading") : t("resend")}
                  </Button>
                )}
              </Stack>

              <Button
                fullWidth
                color="inherit"
                onClick={handleBack}
                sx={{ mt: 1 }}
              >
                {t("changeIdentifier")}
              </Button>
            </>
          )}

          <Divider sx={{ my: 3 }} />

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
            textAlign:"center",
            display:"block",
            lineHeight:2.2}}
          >
            {t("termsPrefix")}{" "}
            <Typography
              component="a"
              href="/terms"
              variant="caption"
              color="text.primary"
              sx={{fontWeight:700, textDecoration: "underline" }}
            >
              {t("terms")}
            </Typography>
            {" "}{t("and")}{" "}
            <Typography
              component="a"
              href="/privacy"
              variant="caption"
              color="text.primary"
              sx={{fontWeight:700, textDecoration: "underline" }}
            >
              {t("privacy")}
            </Typography>
            {" "}{t("termsSuffix")}
          </Typography>
        </Paper>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{  
            textAlign:"center",
            display:"block",
            mt: 3 }}
        >
          {t("footer")}
        </Typography>
      </Container>
    </Box>
  );
}
