import ButtonSecond from "../../../../components/ButtonSecond"
import Footer from "../../../../components/Footer"
import TextAnimation from "../../../../components/TextAnimation"
import { useTranslations } from "next-intl"
import Header from "../../../../components/HeaderSecond"
import Revealer from "../../../../components/Revealer"
import { pageMetadata } from "@/lib/seo"

export const generateMetadata = pageMetadata("business")

export default function UnternehmerPage() {
  const t = useTranslations("coachingPage")
  const u = useTranslations("unternehmerPage")
  const btn = useTranslations("buttons")

  return (
    <>
      <Revealer />
      <Header />
      <div className="">
        <section className="text-[rgba(44,67,102,1)] max-[600px]:mt-[73px]">
          <div>

            <div className="border-b p-5">
              <TextAnimation>
                <h1 className="text-[80px] leading-[80px] max-[600px]:text-[28px] max-[600]:leading-[36px]">
                  {u("headline")}                </h1>
              </TextAnimation>
            </div>


            <div className="grid grid-cols-2 text-2xl max-[600px]:text-[16px] max-[600px]:leading-[24px] max-[600px]:grid-cols-1">
              <div></div>

              <div className="border-l p-5">
                <TextAnimation>
                  <p className=" text-gray-500">
                    {u("intro")}
                  </p>
                </TextAnimation>
              </div>

            </div>

            <div className="grid grid-cols-2 text-2xl border-t max-[600px]:grid-cols-1 max-[600px]:text-[16px] max-[600px]:leading-[24px]">
              <div className="p-5">
                <TextAnimation>
                  <p className="relative w-fit lineunder important-word">
                    {u("candidatesTitle")}
                  </p>
                </TextAnimation>
              </div>

              <div className="border-l p-5">
                <TextAnimation>
                  <p className="text-gray-500">
                    {u("candidatesText1")}
                  </p>
                </TextAnimation>
                <br />
                <TextAnimation>
                  <p className="text-gray-500">
                    {u("candidatesText2")}
                  </p>
                </TextAnimation>
              </div>
            </div>

            <div className="grid grid-cols-2 text-2xl border-t max-[600px]:grid-cols-1 max-[600px]:text-[16px] max-[600px]:leading-[24px]">
              <div className="p-5">
                <TextAnimation>
                  <p className="relative w-fit lineunder important-word">
                    {u("directTitle")}
                  </p>
                </TextAnimation>
              </div>


              <div className="border-l  text-gray-500">
                <div className="p-5">
                  <TextAnimation>
                    <p>
                      {u("directText1")}
                    </p>
                  </TextAnimation>
                  <br />
                  <TextAnimation>
                    <p>
                      {u("directText2")}
                    </p>
                  </TextAnimation>
                </div>
              </div>
            </div>

            <div className="border-y p-5">
              <TextAnimation>
                <p className="text-[75px] leading-[80px] max-[600px]:text-[28px] max-[600]:leading-[36px]">
                  {u("headline2")}
                </p>
              </TextAnimation>
            </div>

            <div className="grid grid-cols-2 text-2xl border-b max-[600px]:grid-cols-1 max-[600px]:text-[16px] max-[600px]:leading-[24px]">
              <div></div>

              <div className="border-l  text-gray-500">
                <div className="p-5">
                  <div>
                    <TextAnimation>
                      <p>
                        {u("changeText1")}
                      </p>
                    </TextAnimation>
                    <br />
                    <TextAnimation>
                      <p>
                        {u("changeText2")}
                      </p>
                    </TextAnimation>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 text-2xl max-[600px]:grid-cols-1 max-[600px]:text-[16px] max-[600px]:leading-[24px]">
              <div></div>
              <div className="border-l">
                <div className="p-5">
                  <TextAnimation>
                    <p className="text-gray-500" dangerouslySetInnerHTML={{ __html: t.raw("finalMessage") }}>
                    </p>
                  </TextAnimation>
                </div>

                <div className="p-5 pb-5">
                  <ButtonSecond btnText={`${btn("titleAdvise")}`} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}

export async function generateStaticParams() {
  return [{ locale: 'de' }, { locale: 'ru' }, { locale: 'ua' }];
}
