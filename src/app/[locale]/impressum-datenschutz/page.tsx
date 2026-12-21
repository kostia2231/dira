import Footer from "../../../../components/Footer";
import Header from "../../../../components/HeaderSecond";
import Revealer from "../../../../components/Revealer";
import { pageMetadata } from "@/lib/seo"
import { LEGAL } from "@/content/legal";

export const generateMetadata = pageMetadata("legal")

export default async function ImpressumDatenschutz({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const c = LEGAL[locale as keyof typeof LEGAL] ?? LEGAL.de;

  return (
    <>
      <Revealer />
      <Header />
      <div className="text-page p-5 pb-20 text-gray-500 min-[600px]:w-[50vw] max-[600px]:pt-25">
        <h1>{c.imprintTitle}</h1>

        <address>
          <strong>D.I.R.A. – Arbeitsvermittlung</strong>
          <br />
          Schöneberger Str. 6
          <br />
          12103 Berlin-Tempelhof
          <br />
          {c.owner}
        </address>

        <h2>{c.contactTitle}</h2>
        <p>
          <strong>{c.phone}</strong> <a href="tel:03053799100">030 53799100</a>
          <br />
          <strong>{c.mobile}</strong>{" "}
          <a href="tel:+4917621146010">+49 176 21146010</a>
          <br />
          <strong>{c.emailCoaching}</strong>{" "}
          <a href="mailto:team.coaching@avbr.de">team.coaching@avbr.de</a>
          <br />
          <strong>{c.emailPlacement}</strong>{" "}
          <a href="mailto:job.vermittlung@avbr.de">job.vermittlung@avbr.de</a>
        </p>

        <hr className="my-10" />

        <section aria-labelledby="datenschutz">
          <p
            id="datenschutz"
            role="heading"
            aria-level={2}
            className="text-[32px] leading-[1.2] font-semibold text-[rgba(44,67,102,1)] max-[600px]:text-[24px]"
          >
            {c.privacyTitle}
          </p>

          {c.translationNote ? (
            <p>
              <em>{c.translationNote}</em>
            </p>
          ) : null}

          <h2>{c.controllerTitle}</h2>
          <p>{c.controllerIntro}</p>
          <address>
            D.I.R.A. – Arbeitsvermittlung, Inh. Dipl.-Ing. Gennadi Rouditser
            <br />
            Schöneberger Str. 6, 12103 Berlin-Tempelhof
            <br />
            {c.email}{" "}
            <a href="mailto:job.vermittlung@avbr.de">job.vermittlung@avbr.de</a>
          </address>

          {c.sections.map((section) => (
            <div key={section.title}>
              <h2>{section.title}</h2>
              {section.blocks.map((block) =>
                Array.isArray(block) ? (
                  <ul key={block[0]}>
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={block}>{block}</p>
                ),
              )}
            </div>
          ))}
        </section>
      </div>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  return [{ locale: "de" }, { locale: "ru" }, { locale: "ua" }];
}
