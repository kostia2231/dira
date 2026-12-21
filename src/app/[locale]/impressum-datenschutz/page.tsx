import Footer from "../../../../components/Footer";
import Header from "../../../../components/HeaderSecond";
import Revealer from "../../../../components/Revealer";
import { pageMetadata } from "@/lib/seo"

export const generateMetadata = pageMetadata("legal")

export default function ImpressumDatenschutz() {
  return (
    <>
      <Revealer />
      <Header />
      <div className="text-page p-5 pb-20 text-gray-500 min-[600px]:w-[50vw] max-[600px]:pt-25">
        <h1>Impressum</h1>

        <address>
          <strong>D.I.R.A. – Arbeitsvermittlung</strong>
          <br />
          Schöneberger Str. 6
          <br />
          12103 Berlin-Tempelhof
          <br />
          Inh. Dipl.-Ing. Gennadi Rouditser
        </address>

        <h2>Kontakt</h2>
        <p>
          <strong>Tel.:</strong> <a href="tel:03053799100">030 53799100</a>
          <br />
          <strong>Mobil:</strong>{" "}
          <a href="tel:+4917621146010">+49 176 21146010</a>
          <br />
          <strong>E-Mail (Coaching):</strong>{" "}
          <a href="mailto:team.coaching@avbr.de">team.coaching@avbr.de</a>
          <br />
          <strong>E-Mail (Arbeitsvermittlung):</strong>{" "}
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
            Datenschutz
          </p>

          <h2>1. Verantwortlicher</h2>
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          </p>
          <address>
            D.I.R.A. – Arbeitsvermittlung, Inh. Dipl.-Ing. Gennadi Rouditser
            <br />
            Schöneberger Str. 6, 12103 Berlin-Tempelhof
            <br />
            E-Mail:{" "}
            <a href="mailto:job.vermittlung@avbr.de">job.vermittlung@avbr.de</a>
          </address>

          <h2>2. Erhebung und Verarbeitung personenbezogener Daten</h2>
          <p>
            Wir erheben, verarbeiten und nutzen Ihre personenbezogenen Daten
            nur, soweit dies zur Bereitstellung einer funktionsfähigen Website
            sowie unserer Inhalte und Leistungen erforderlich ist.
          </p>
          <p>
            Personenbezogene Daten sind alle Informationen, die sich auf eine
            identifizierte oder identifizierbare natürliche Person beziehen –
            z. B. Name, Adresse, E-Mail-Adresse, Telefonnummer.
          </p>
          <p>
            Die Datenverarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit.
            a (Einwilligung), lit. b (Vertragserfüllung), lit. c (rechtliche
            Verpflichtung) oder lit. f (berechtigtes Interesse) DSGVO.
          </p>

          <h2>3. Hosting und Server-Logfiles</h2>
          <p>
            Diese Website wird bei Netlify, Inc. (San Francisco, USA) gehostet.
            Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch
            notwendige Zugriffsdaten, insbesondere IP-Adresse, Datum und
            Uhrzeit des Zugriffs, aufgerufene Seite sowie Browser- und
            Geräteinformationen.
          </p>
          <p>
            Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f
            DSGVO. Unser berechtigtes Interesse liegt in der sicheren und
            stabilen Bereitstellung der Website. Dabei können Daten in die USA
            übermittelt werden.
          </p>

          <h2>4. Cookies und lokaler Speicher</h2>
          <p>
            Wir verwenden keine Analyse-, Tracking- oder Werbe-Cookies. Die
            Website setzt ausschließlich ein technisch notwendiges Cookie
            („NEXT_LOCALE“), das die gewählte Sprache speichert. Zusätzlich
            wird im lokalen Speicher Ihres Browsers vermerkt, dass Sie eine
            Sprache ausgewählt haben, damit die Sprachauswahl nicht erneut
            angezeigt wird.
          </p>
          <p>
            Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG sowie Art. 6 Abs. 1
            lit. f DSGVO. Sie können das Cookie und den lokalen Speicher
            jederzeit in den Einstellungen Ihres Browsers löschen.
          </p>

          <h2>5. Kontaktaufnahme</h2>
          <p>
            Wenn Sie mit uns Kontakt aufnehmen (z. B. per E-Mail, Telefon oder
            WhatsApp), werden Ihre Angaben zur Bearbeitung Ihrer Anfrage und
            für den Fall von Anschlussfragen gespeichert. Diese Daten geben wir
            nicht ohne Ihre ausdrückliche Einwilligung weiter.
          </p>

          <h2>6. Links zu externen Diensten</h2>
          <p>
            Unsere Website enthält Links zu externen Diensten: Calendly
            (Terminbuchung), WhatsApp, Google Maps, Facebook und Instagram. Es
            handelt sich um einfache Links – Inhalte dieser Anbieter werden
            nicht in unsere Website eingebunden. Daten werden erst dann an den
            jeweiligen Anbieter übertragen, wenn Sie einen solchen Link
            anklicken. Für die Datenverarbeitung dort gelten die
            Datenschutzbestimmungen des jeweiligen Anbieters.
          </p>

          <h2>7. Weitergabe von Daten an Dritte</h2>
          <p>
            Eine Weitergabe Ihrer personenbezogenen Daten an Dritte erfolgt
            nicht, es sei denn:
          </p>
          <ul>
            <li>
              Sie haben ausdrücklich eingewilligt (Art. 6 Abs. 1 lit. a DSGVO),
            </li>
            <li>
              die Weitergabe ist zur Erfüllung vertraglicher Verpflichtungen
              erforderlich (Art. 6 Abs. 1 lit. b DSGVO),
            </li>
            <li>
              wir sind gesetzlich dazu verpflichtet (Art. 6 Abs. 1 lit. c
              DSGVO), oder
            </li>
            <li>
              die Weitergabe ist zur Wahrung berechtigter Interessen
              erforderlich und es besteht kein Grund zur Annahme, dass Sie ein
              überwiegendes schutzwürdiges Interesse an der Nichtweitergabe
              Ihrer Daten haben (Art. 6 Abs. 1 lit. f DSGVO).
            </li>
          </ul>

          <h2>8. Speicherdauer</h2>
          <p>
            Wir speichern personenbezogene Daten nur so lange, wie es für die
            genannten Zwecke erforderlich ist oder gesetzliche
            Aufbewahrungspflichten bestehen. Danach werden die Daten gelöscht.
          </p>

          <h2>9. Ihre Rechte</h2>
          <p>Sie haben jederzeit das Recht auf:</p>
          <ul>
            <li>
              Auskunft über Ihre bei uns gespeicherten Daten (Art. 15 DSGVO),
            </li>
            <li>
              Berichtigung unrichtiger oder unvollständiger Daten (Art. 16
              DSGVO),
            </li>
            <li>
              Löschung Ihrer bei uns gespeicherten Daten, soweit keine
              gesetzlichen Aufbewahrungspflichten entgegenstehen (Art. 17
              DSGVO),
            </li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
            <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO).</li>
          </ul>
          <p>
            Bitte wenden Sie sich zur Ausübung Ihrer Rechte an den oben
            genannten Verantwortlichen.
          </p>
          <p>
            Sie haben außerdem das Recht, sich bei einer
            Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Für
            uns zuständig ist die Berliner Beauftragte für Datenschutz und
            Informationsfreiheit.
          </p>

          <h2>10. Widerruf von Einwilligungen</h2>
          <p>
            Wenn Sie uns eine Einwilligung zur Verarbeitung Ihrer
            personenbezogenen Daten erteilt haben, können Sie diese jederzeit
            mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis
            zum Widerruf erfolgten Verarbeitung bleibt davon unberührt.
          </p>

          <h2>11. Sicherheit</h2>
          <p>
            Wir treffen technische und organisatorische Sicherheitsmaßnahmen,
            um Ihre Daten vor Manipulation, Verlust, Zerstörung oder dem
            Zugriff unberechtigter Personen zu schützen. Unsere
            Sicherheitsmaßnahmen werden regelmäßig entsprechend der
            technologischen Entwicklung angepasst.
          </p>

          <h2>12. Änderungen dieser Datenschutzerklärung</h2>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf zu
            ändern, z. B. bei neuen rechtlichen Anforderungen oder Änderungen
            unserer Services. Es gilt stets die zum Zeitpunkt Ihres Besuchs
            aktuelle Version auf unserer Website.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  return [{ locale: "de" }, { locale: "ru" }, { locale: "ua" }];
}
