import Footer from "../../../../components/Footer";
import Header from "../../../../components/HeaderSecond";
import Revealer from "../../../../components/Revealer";
import { pageMetadata } from "@/lib/seo"
import { LEITBILD } from "@/content/leitbild";

export const generateMetadata = pageMetadata("mission")

export default async function Leitbild({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const c = LEITBILD[locale as keyof typeof LEITBILD] ?? LEITBILD.de;

  return (
    <>
      <Revealer />
      <Header />
      <div className="text-page p-5 pb-20 text-gray-500 min-[600px]:w-[50vw] max-[600px]:pt-25">
        <h1>{c.title}</h1>
        {c.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p>
          <strong>{c.goalsTitle}</strong>
        </p>
        <ul>
          {c.goals.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </div>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  return [{ locale: "de" }, { locale: "ru" }, { locale: "ua" }];
}
