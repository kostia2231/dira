"use client";

import ButtonSecond from "./ButtonSecond";
import TextAnimation from "./TextAnimation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import FacebookIcon from "./icons/Facebook";
import InstagramIcon from "./icons/Instagram";
import Link from "next/link";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  const path = usePathname();
  const isContactPage = [
    "/de/kontakte",
    "/ru/kontakte",
    "/ua/kontakte",
  ].includes(path);

  // On the contact page this block is the page itself, so its title is the h1.
  const ContactsTitle = isContactPage ? "h1" : "p";

  const onClick = () => {
    window.open("https://maps.app.goo.gl/H1SEHTy8N4ME7sVX7");
  };

  return (
    <>
      <div
        id="footer"
        className={`${
          isContactPage ? "" : "border-t"
        } grid grid-cols-2 border-b max-[600px]:grid-cols-1 ${
          isContactPage ? "max-[600px]:mt-[73px]" : ""
        }`}
      >
        <div>
          <div className="flex justify-between text-[rgba(44,67,102,1)]">
            <div className="p-5">
              <TextAnimation>
                <ContactsTitle className="text-[75px] leading-[80px] max-[600px]:text-[28px] max-[600]:leading-[36px]">
                  {t("contacts")}
                </ContactsTitle>
              </TextAnimation>
            </div>
            {/* <div className="m-5 h-3.5 w-3.5 rounded-full bg-[rgb(14,41,94)]"></div> */}
          </div>
        </div>
        <div className="text-2xl flex flex-col gap-5 text-gray-500 border-l max-[600px]:text-[16px] max-[600px]:leading-[24px]">
          <div>
            <div className="p-5 border-b max-[600px]:border-t">
              <TextAnimation>
                <p>
                  <span className="important-word">{t("addressLabel")}</span>
                  <br />
                  <span>{t("address")}</span>
                </p>
              </TextAnimation>
            </div>

            <div className="py-5 pl-5">
              <TextAnimation>
                <p
                  className="text-[16px] leading-[24px] whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: t("publicTransport") }}
                ></p>
              </TextAnimation>
            </div>
          </div>

          <div className="px-5">
            <ButtonSecond onClick={onClick} btnText={t("buttonMap")} />
          </div>

          <div className="p-5 pb-0 border-t">
            <TextAnimation>
              <p>
                <span className="important-word">{t("coachingLabel")}</span>
                <br />
                <span>
                  <a
                    href="https://wa.me/+4917621146010"
                    className="underline-animation mr-2.5"
                  >
                    +49 ( 176 ) 21 14 6010
                  </a>
                  <span className="h-full border-r max-[600px]:hidden"></span>
                  <br className="min-[600px]:hidden" />
                  <a
                    href="mailto:team.coaching@avbr.de"
                    className="underline-animation min-[600px]:ml-2.5"
                  >
                    team.coaching@avbr.de
                  </a>
                </span>
              </p>
            </TextAnimation>
          </div>

          <div className="p-5 pb-5 border-t">
            <TextAnimation>
              <p>
                <span className="important-word">{t("jobPlacementLabel")}</span>
                <br />
                <span></span>
                <span>
                  <a
                    href="tel:03053799100"
                    className="underline-animation mr-2.5"
                  >
                    030 53799100
                  </a>
                  <span className="h-full border-r max-[600px]:hidden"></span>
                  <br className="min-[600px]:hidden" />
                  <a
                    href="mailto:job.vermittlung@avbr.de"
                    className="underline-animation min-[600px]:ml-2.5"
                  >
                    job.vermittlung@avbr.de
                  </a>
                </span>
              </p>
            </TextAnimation>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 text-[12px] text-[rgba(44,67,102,1)] font-semibold  max-[600px]:text-[10px]">
        <div className="p-5 flex gap-5 max-[600px]:flex-col">
          <a
            href="https://www.facebook.com/dira.arbeitsvermittlungCouchig/"
            className="hover:opacity-50 cursor-pointer"
          >
            <FacebookIcon size={20} />
          </a>
          <a
            href="https://www.instagram.com/diraarbeitsvermittlung/"
            className="hover:opacity-50 cursor-pointer flex"
          >
            <InstagramIcon size={20} />
          </a>
        </div>
        <div className="border-l  flex justify-between max-[600px]:flex-col">
          <div className="flex gap-5 max-[600px]:flex-col p-5">
            <Link
              href={`/${locale}/leitbild`}
              className="underline-animation cursor-pointer"
            >
              {t("nav.mission")}
            </Link>
            <Link
              href={`/${locale}/impressum-datenschutz`}
              className="underline-animation cursor-pointer"
            >
              {t("nav.imprintPrivacy")}
            </Link>
          </div>
          <div className="flex justify-center items-center p-5 max-[600px]:border-t">
            <p className="mr-auto">© {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </>
  );
}
