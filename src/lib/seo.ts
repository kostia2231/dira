import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://dira.agency";
export const SITE_NAME = "DIRA";

type Locale = (typeof routing.locales)[number];

// The site uses "ua" in URLs, but the language code search engines expect is "uk".
export const HREFLANG: Record<Locale, string> = {
  de: "de",
  ru: "ru",
  ua: "uk",
};

const OG_LOCALE: Record<Locale, string> = {
  de: "de_DE",
  ru: "ru_RU",
  ua: "uk_UA",
};

export const PAGES = {
  home: "",
  about: "/uber-uns",
  coaching: "/coaching",
  business: "/unternehmer",
  jobs: "/jobangebote",
  contacts: "/kontakte",
  mission: "/leitbild",
  legal: "/impressum-datenschutz",
} as const;

export type PageKey = keyof typeof PAGES;

// Pages whose text exists only in German: every locale points to the German URL
// so search engines don't index the same German text three times.
export const GERMAN_ONLY: readonly PageKey[] = ["mission", "legal"];

type Texts = { title: string; description: string };

const TEXTS: Record<PageKey, Record<Locale, Texts>> = {
  home: {
    de: {
      title: "DIRA – Arbeitsvermittlung & Coaching in Berlin",
      description:
        "Private Arbeitsvermittlung in Berlin-Tempelhof: Seit über 20 Jahren begleiten wir Arbeitssuchende und Unternehmen – mit persönlicher Beratung, Coaching und Jobvermittlung.",
    },
    ru: {
      title: "DIRA – трудоустройство и коучинг в Берлине",
      description:
        "Частное агентство по трудоустройству в Берлине (Темпельхоф): более 20 лет помогаем соискателям и компаниям – личные консультации, коучинг и подбор работы в Германии.",
    },
    ua: {
      title: "DIRA – працевлаштування та коучинг у Берліні",
      description:
        "Приватна агенція з працевлаштування в Берліні (Темпельгоф): понад 20 років допомагаємо шукачам роботи та компаніям – особисті консультації, коучинг і підбір роботи в Німеччині.",
    },
  },
  about: {
    de: {
      title: "Über uns – private Arbeitsvermittlung in Berlin",
      description:
        "Wer wir sind und wie wir arbeiten: persönliche Arbeitsvermittlung, Coaching und Personalvermittlung für Arbeitssuchende und Unternehmen in Berlin.",
    },
    ru: {
      title: "О нас – частное агентство по трудоустройству в Берлине",
      description:
        "Кто мы и как работаем: личное сопровождение при поиске работы, коучинг и подбор персонала для соискателей и компаний в Берлине.",
    },
    ua: {
      title: "Про нас – приватна агенція з працевлаштування в Берліні",
      description:
        "Хто ми і як працюємо: особистий супровід у пошуку роботи, коучинг і підбір персоналу для шукачів роботи та компаній у Берліні.",
    },
  },
  coaching: {
    de: {
      title: "Coaching für Arbeitssuchende und Gründer in Berlin",
      description:
        "Individuelles Coaching in Berlin: Bewerbung, Weiterbildung, Praktika, Existenzgründung und Stabilisierung am Arbeitsplatz – auch mit AVGS-Gutschein.",
    },
    ru: {
      title: "Коучинг для соискателей и предпринимателей в Берлине",
      description:
        "Индивидуальный коучинг в Берлине: резюме и собеседования, повышение квалификации, практика, открытие своего дела и адаптация на рабочем месте – в том числе по ваучеру AVGS.",
    },
    ua: {
      title: "Коучинг для шукачів роботи та підприємців у Берліні",
      description:
        "Індивідуальний коучинг у Берліні: резюме та співбесіди, підвищення кваліфікації, практика, відкриття власної справи й адаптація на робочому місці – зокрема за ваучером AVGS.",
    },
  },
  business: {
    de: {
      title: "Personalvermittlung für Unternehmen in Berlin",
      description:
        "Passgenaue Bewerbervorschläge, professionelle Vorauswahl und Beratung bei Personalfragen – DIRA unterstützt Unternehmen bei der Suche nach Mitarbeitenden.",
    },
    ru: {
      title: "Подбор персонала для компаний в Берлине",
      description:
        "Подходящие кандидаты, профессиональный предварительный отбор и консультации по кадровым вопросам – DIRA помогает компаниям находить сотрудников.",
    },
    ua: {
      title: "Підбір персоналу для компаній у Берліні",
      description:
        "Відповідні кандидати, професійний попередній відбір і консультації з кадрових питань – DIRA допомагає компаніям знаходити працівників.",
    },
  },
  jobs: {
    de: {
      title: "Jobangebote in Berlin – Lager, Pflege, Büro, IT und mehr",
      description:
        "Aktuelle Stellen in Berlin: Lager & Logistik, Pflege & Gesundheit, Büro & Verwaltung, Handwerk, Gastronomie, Verkauf und IT. Wir bringen Sie mit passenden Arbeitgebern zusammen.",
    },
    ru: {
      title: "Вакансии в Берлине – склад, уход, офис, IT и другое",
      description:
        "Актуальные вакансии в Берлине: склад и логистика, уход и медицина, офис и администрация, ремесло, гастрономия, продажи и IT. Подбираем работодателя под вас.",
    },
    ua: {
      title: "Вакансії в Берліні – склад, догляд, офіс, IT та інше",
      description:
        "Актуальні вакансії в Берліні: склад і логістика, догляд і медицина, офіс та адміністрація, ремесло, гастрономія, продажі й IT. Підбираємо роботодавця саме для вас.",
    },
  },
  contacts: {
    de: {
      title: "Kontakt – DIRA Arbeitsvermittlung Berlin-Tempelhof",
      description:
        "So erreichen Sie uns: Schöneberger Str. 6, 12103 Berlin-Tempelhof. Telefon, E-Mail, WhatsApp und Online-Terminbuchung für eine kostenlose Beratung.",
    },
    ru: {
      title: "Контакты – DIRA, агентство по трудоустройству в Берлине",
      description:
        "Как с нами связаться: Schöneberger Str. 6, 12103 Berlin-Tempelhof. Телефон, e-mail, WhatsApp и онлайн-запись на бесплатную консультацию.",
    },
    ua: {
      title: "Контакти – DIRA, агенція з працевлаштування в Берліні",
      description:
        "Як з нами зв'язатися: Schöneberger Str. 6, 12103 Berlin-Tempelhof. Телефон, e-mail, WhatsApp та онлайн-запис на безкоштовну консультацію.",
    },
  },
  mission: {
    de: {
      title: "Leitbild",
      description:
        "Leitbild: Werte, Grundsätze und gemeinsame Ziele in der privaten Arbeitsvermittlung.",
    },
    ru: {
      title: "Leitbild – принципы работы",
      description:
        "Leitbild: ценности, принципы и общие цели в сфере частного трудоустройства (текст на немецком языке).",
    },
    ua: {
      title: "Leitbild – принципи роботи",
      description:
        "Leitbild: цінності, принципи та спільні цілі у сфері приватного працевлаштування (текст німецькою мовою).",
    },
  },
  legal: {
    de: {
      title: "Impressum & Datenschutz",
      description:
        "Impressum und Datenschutzerklärung der D.I.R.A. – Arbeitsvermittlung, Berlin-Tempelhof.",
    },
    ru: {
      title: "Выходные данные и защита данных",
      description:
        "Выходные данные (Impressum) и политика конфиденциальности D.I.R.A. – Arbeitsvermittlung, Берлин.",
    },
    ua: {
      title: "Вихідні дані та захист даних",
      description:
        "Вихідні дані (Impressum) і політика конфіденційності D.I.R.A. – Arbeitsvermittlung, Берлін.",
    },
  },
};

function asLocale(locale: string): Locale {
  return (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
}

export function pageUrl(locale: string, page: PageKey) {
  return `${SITE_URL}/${locale}${PAGES[page]}`;
}

export function languageAlternates(page: PageKey) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[HREFLANG[l]] = pageUrl(l, page);
  languages["x-default"] = pageUrl(routing.defaultLocale, page);
  return languages;
}

export function buildMetadata(localeParam: string, page: PageKey): Metadata {
  const locale = asLocale(localeParam);
  const { title, description } = TEXTS[page][locale];
  const germanOnly = GERMAN_ONLY.includes(page);
  const url = pageUrl(germanOnly ? routing.defaultLocale : locale, page);
  // The home title already carries the brand; other pages get " | DIRA" from the layout template.
  const fullTitle = page === "home" ? title : `${title} | ${SITE_NAME}`;

  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: germanOnly
      ? { canonical: url }
      : { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}

export function pageMetadata(page: PageKey) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale } = await params;
    return buildMetadata(locale, page);
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EmploymentAgency",
  name: "D.I.R.A. – Arbeitsvermittlung",
  alternateName: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/og.png`,
  telephone: "+49 30 53799100",
  email: "job.vermittlung@avbr.de",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Schöneberger Str. 6",
    postalCode: "12103",
    addressLocality: "Berlin",
    addressCountry: "DE",
  },
  areaServed: "Berlin",
  availableLanguage: ["de", "ru", "uk"],
  sameAs: [
    "https://www.instagram.com/diraarbeitsvermittlung/",
    "https://www.facebook.com/dira.arbeitsvermittlungCouchig/",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: ["D.I.R.A. – Arbeitsvermittlung", "DIRA Arbeitsvermittlung"],
  url: SITE_URL,
};
