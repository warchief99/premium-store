import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export type Locale = "fa" | "en";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();

  const savedLocale = cookieStore.get("NOVA_LOCALE")?.value;

  const locale: Locale = savedLocale === "en" ? "en" : "fa";

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});