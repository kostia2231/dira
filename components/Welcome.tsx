'use client'

import ButtonSecond from "./ButtonSecond"
import TextAnimation from "./TextAnimation"
import ParallaxImageOne from "./ParallaxImageOne"
import { useTranslations } from "next-intl"

export default function Welcome() {
  const t = useTranslations("welcome")
  const tBtn = useTranslations("buttons")
  const onClick = () => {
    window.open("https://calendly.com/dira-arbeitsvermittlung/30min")
  }

  return (
    <>
      <div className="grid">
        <div className="border-b p-5 pt-2.5 max-[600px]:hidden">
          <TextAnimation>
            <h1
              className="text-[75px] leading-[80px] text-[rgba(44,67,102,1)] max-[600px]:text-[28px] max-[600]:leading-[36px]"
              dangerouslySetInnerHTML={{ __html: t("headline") }}
            />
          </TextAnimation>

          <div className="pt-5 min-[600px]:hidden">
            <ButtonSecond btnText={tBtn("titleBooking")} />
          </div>
        </div>

        <div className="grid grid-cols-2 text-2xl max-[600px]:grid-cols-1">
          <div className="p-5 flex justify-between flex-col h-full max-[600px]:pb-0">
            <div className="flex flex-col justify-between h-full">
              <TextAnimation>
                <p className="relative w-fit lineunder important-word max-[600px]:text-[16px] max-[600px]:leading-[24px]">
                  {t("leftColumn.since", { count: t("leftColumn.count") })}
                </p>
              </TextAnimation>
              <div className="mb-5 text-[16px] leading-[24px] flex items-center cursor-pointer underline-animation w-fit" />
            </div>
          </div>

          <div className="p-5 pr-0 border-l flex flex-col gap-10 text-gray-500">
            <TextAnimation>
              <p className="pr-5 max-[600px]:text-[16px] max-[600px]:leading-[24px]">
                {t.rich("rightColumn.paragraph", {
                  personal: (chunks) => <span className="important-word">{chunks}</span>,
                  engaged: (chunks) => <span className="important-word">{chunks}</span>,
                  experienced: (chunks) => <span className="important-word">{chunks}</span>,
                  together: (chunks) => <span className="important-word">{chunks}</span>,
                })}
              </p>
            </TextAnimation>

            <div className="pr-5">
              <ButtonSecond btnText={tBtn("titleAdvise")} onClick={onClick} />
            </div>
          </div>
        </div>

        <div className="min-[600px]:hidden border-t">
          <ParallaxImageOne imageUrl="/images/12_sm.webp" speed={0} />
        </div>
      </div >
    </>
  )
}
