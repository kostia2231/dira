import "../globals.css";
import HeaderMobile from "../../../components/mobile/HeaderMobile";
import { Providers } from "../providers";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import LanguageGate from "../../../components/LanguageGate";
import type { Metadata } from "next";
import {
  HREFLANG,
  SITE_NAME,
  SITE_URL,
  buildMetadata,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    ...buildMetadata(locale, "home"),
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.png", type: "image/png" },
      ],
    },
  };
}

const manrope = Manrope({
  variable: "--font-manrope-sans",
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={HREFLANG[locale]}>
      <body className={`${manrope.variable} antialiased`} id="__next">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([websiteJsonLd, organizationJsonLd]),
          }}
        />
        <NextIntlClientProvider>
          <Providers>
            <HeaderMobile />
            <LanguageGate />
            <main className="contents">{children}</main>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
