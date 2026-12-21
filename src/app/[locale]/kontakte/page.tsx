import Footer from "../../../../components/Footer"
import Header from "../../../../components/HeaderSecond"
import Revealer from "../../../../components/Revealer";
import { pageMetadata } from "@/lib/seo"

export const generateMetadata = pageMetadata("contacts")

export default function Kontakte() {
  return (
    <>
      <Revealer />
      <Header />
      <Footer />
    </>
  )
}

export async function generateStaticParams() {
  return [{ locale: 'de' }, { locale: 'ru' }, { locale: 'ua' }];
}
