"use client";

import type { ReactNode } from "react";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { NextIntlClientProvider } from "next-intl";
import ReduxProvider from "@/providers/ReduxProvider";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import localFont from "next/font/local";

import  ThemeModeProvider  from "@/providers/ThemeModeProvider";
const iranSans = localFont({
  src: [
    {
      path: "../fonts/iranyekan/woff2/iranyekanwebbold(fanum).woff2",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-iran"
});

const outfit = localFont({
  src: [
    {
      path: "../fonts/outfit/Outfit-Bold.ttf",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-outfit"
});
type Props = {
  children: ReactNode;
  locale: "fa" | "en";
  messages: Record<string, unknown>;
  direction: "rtl" | "ltr";
};

export default function AppProviders({
  children,
  locale,
  messages,
  direction,
}: Props) {
  return (
    <AppRouterCacheProvider
      options={{
        key: direction === "rtl" ? "muirtl" : "mui",
        stylisPlugins:
          direction === "rtl" ? [prefixer, rtlPlugin] : [prefixer],
      }}
    >
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
      >
        <ThemeModeProvider direction={direction}>
          <ReduxProvider>
          {children}
          </ReduxProvider>
        </ThemeModeProvider>
      </NextIntlClientProvider>
    </AppRouterCacheProvider>
  );
}