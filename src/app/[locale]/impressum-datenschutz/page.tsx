import Header from "../../../../components/HeaderSecond";
import Revealer from "../../../../components/Revealer";
import { pageMetadata } from "@/lib/seo"

export const generateMetadata = pageMetadata("legal")

export default function Kontakte() {
  return (
    <>
      <Revealer />
      <Header />
      <div className="p-5 text-gray-500 min-[600px]:w-[50vw] max-[600px]:pt-25">
        <h1>Impressum</h1>

        <address>
          <strong>D.I.R.A. – Arbeitsvermittlung</strong>
          <br />
          Schöneberger Str. 6,
          <br />
          12103 Berlin- Tempelhof NL
          <br />
          Inh. Dipl.-Ing. Gennadi Rouditser
          <br />
        </address>

        <h2>Kontakt</h2>
        <p>
          <strong>Tel.:</strong> +49 176 21146010
          <br />
          <strong>E-Mail (Coaching):</strong>{" "}
          <a href="mailto:team.coaching@avbr.de">team.coaching@avbr.de</a>
          <br />
          <strong>E-Mail (Arbeitsvermittlung):</strong>{" "}
          <a href="mailto:job.vermittlung@avbr.de">job.vermittlung@avbr.de</a>
        </p>

        <hr className="my-5" />

        <h1>Datenschutz</h1>

        <ol>
          <li>
            <h2>Erhebung und Verarbeitung personenbezogener Daten</h2>
            <p>
              Wir erheben, verarbeiten und nutzen Ihre personenbezogenen Daten
              nur, soweit dies zur Bereitstellung einer funktionsfähigen Website
              sowie unserer Inhalte und Leistungen erforderlich ist.
            </p>
            <p>
              Personenbezogene Daten sind alle Informationen, die sich auf eine
              identifizierte oder identifizierbare natürliche Person beziehen –
              z. B. Name, Adresse, E-Mail-Adresse, Telefonnummer.
            </p>
            <p>
              Die Datenverarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit.
              a (Einwilligung), lit. b (Vertragserfüllung), lit. c (rechtliche
              Verpflichtung) oder lit. f (berechtigtes Interesse) DSGVO.
            </p>
          </li>
          <li>
            <h2>Kontaktaufnahme</h2>
            <p>
              Wenn Sie mit uns Kontakt aufnehmen (z. B. per E-Mail oder
              Kontaktformular), werden Ihre Angaben zur Bearbeitung Ihrer
              Anfrage und für den Fall von Anschlussfragen gespeichert. Diese
              Daten geben wir nicht ohne Ihre ausdrückliche Einwilligung weiter.
            </p>
          </li>
          <li>
            <h2>Weitergabe von Daten an Dritte</h2>
            <p>
              Eine Weitergabe Ihrer personenbezogenen Daten an Dritte erfolgt
              nicht, es sei denn:
            </p>
            <ul>
              <li>
                Sie haben ausdrücklich eingewilligt (Art. 6 Abs. 1 lit. a
                DSGVO),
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
          </li>
          <li>
            <h2>Ihre Rechte</h2>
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
              <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO),</li>
              <li>Datenübertragbarkeit (Art. 20 DSGVO).</li>
            </ul>
            <p>
              Bitte wenden Sie sich zur Ausübung Ihrer Rechte an die oben
              genannte verantwortliche Stelle.
            </p>
          </li>
          <li>
            <h2>Widerruf von Einwilligungen</h2>
            <p>
              Wenn Sie uns eine Einwilligung zur Verarbeitung Ihrer
              personenbezogenen Daten erteilt haben, können Sie diese jederzeit
              mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis
              zum Widerruf erfolgten Verarbeitung bleibt davon unberührt.
            </p>
          </li>
          <li>
            <h2>Sicherheit</h2>
            <p>
              Wir treffen technische und organisatorische Sicherheitsmaßnahmen,
              um Ihre Daten vor Manipulation, Verlust, Zerstörung oder dem
              Zugriff unberechtigter Personen zu schützen. Unsere
              Sicherheitsmaßnahmen werden regelmäßig entsprechend der
              technologischen Entwicklung angepasst.
            </p>
          </li>
          <li>
            <h2>Änderungen dieser Datenschutzerklärung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf zu
              ändern, z. B. bei neuen rechtlichen Anforderungen oder Änderungen
              unserer Services. Es gilt stets die zum Zeitpunkt Ihres Besuchs
              aktuelle Version auf unserer Website.
            </p>
          </li>
        </ol>
      </div>
    </>
  );
}

export async function generateStaticParams() {
  return [{ locale: "de" }, { locale: "ru" }, { locale: "ua" }];
}
