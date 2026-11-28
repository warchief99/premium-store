import type { ReactNode } from "react";
import Script from "next/script";
import { getLocale, getMessages } from "next-intl/server";

import AppProviders from "@/providers/AppProviders";

type Props = {
  children: ReactNode;
};

export default async function RootLayout({ children }: Props) {
  const locale = (await getLocale()) as "fa" | "en";
  const messages = await getMessages();

  const direction = locale === "fa" ? "rtl" : "ltr";

  return (
   
    <html lang={locale} dir={direction}>
      <body>
        <AppProviders
              locale={locale}
              messages={messages}
              direction={direction}
            >
              {children}
            </AppProviders>
      </body>
    </html>
  );
}