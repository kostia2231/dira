// A block is either a paragraph (string) or a bullet list (string[]).
type Block = string | string[];

type LegalContent = {
  imprintTitle: string;
  owner: string;
  contactTitle: string;
  phone: string;
  mobile: string;
  emailCoaching: string;
  emailPlacement: string;
  privacyTitle: string;
  // Shown only on translated versions: the German text is the binding one.
  translationNote?: string;
  controllerTitle: string;
  controllerIntro: string;
  email: string;
  sections: { title: string; blocks: Block[] }[];
};

export const LEGAL: Record<"de" | "ru" | "ua", LegalContent> = {
  de: {
    imprintTitle: "Impressum",
    owner: "Inh. Dipl.-Ing. Gennadi Rouditser",
    contactTitle: "Kontakt",
    phone: "Tel.:",
    mobile: "Mobil:",
    emailCoaching: "E-Mail (Coaching):",
    emailPlacement: "E-Mail (Arbeitsvermittlung):",
    privacyTitle: "Datenschutz",
    controllerTitle: "1. Verantwortlicher",
    controllerIntro:
      "Verantwortlich für die Datenverarbeitung auf dieser Website ist:",
    email: "E-Mail:",
    sections: [
      {
        title: "2. Erhebung und Verarbeitung personenbezogener Daten",
        blocks: [
          "Wir erheben, verarbeiten und nutzen Ihre personenbezogenen Daten nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist.",
          "Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen – z. B. Name, Adresse, E-Mail-Adresse, Telefonnummer.",
          "Die Datenverarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. a (Einwilligung), lit. b (Vertragserfüllung), lit. c (rechtliche Verpflichtung) oder lit. f (berechtigtes Interesse) DSGVO.",
        ],
      },
      {
        title: "3. Hosting und Server-Logfiles",
        blocks: [
          "Diese Website wird bei Netlify, Inc. (San Francisco, USA) gehostet. Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch notwendige Zugriffsdaten, insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite sowie Browser- und Geräteinformationen.",
          "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der sicheren und stabilen Bereitstellung der Website. Dabei können Daten in die USA übermittelt werden.",
        ],
      },
      {
        title: "4. Cookies und lokaler Speicher",
        blocks: [
          "Wir verwenden keine Analyse-, Tracking- oder Werbe-Cookies. Die Website setzt ausschließlich ein technisch notwendiges Cookie („NEXT_LOCALE“), das die gewählte Sprache speichert. Zusätzlich wird im lokalen Speicher Ihres Browsers vermerkt, dass Sie eine Sprache ausgewählt haben, damit die Sprachauswahl nicht erneut angezeigt wird.",
          "Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG sowie Art. 6 Abs. 1 lit. f DSGVO. Sie können das Cookie und den lokalen Speicher jederzeit in den Einstellungen Ihres Browsers löschen.",
        ],
      },
      {
        title: "5. Kontaktaufnahme",
        blocks: [
          "Wenn Sie mit uns Kontakt aufnehmen (z. B. per E-Mail, Telefon oder WhatsApp), werden Ihre Angaben zur Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen gespeichert. Diese Daten geben wir nicht ohne Ihre ausdrückliche Einwilligung weiter.",
        ],
      },
      {
        title: "6. Links zu externen Diensten",
        blocks: [
          "Unsere Website enthält Links zu externen Diensten: Calendly (Terminbuchung), WhatsApp, Google Maps, Facebook und Instagram. Es handelt sich um einfache Links – Inhalte dieser Anbieter werden nicht in unsere Website eingebunden. Daten werden erst dann an den jeweiligen Anbieter übertragen, wenn Sie einen solchen Link anklicken. Für die Datenverarbeitung dort gelten die Datenschutzbestimmungen des jeweiligen Anbieters.",
        ],
      },
      {
        title: "7. Weitergabe von Daten an Dritte",
        blocks: [
          "Eine Weitergabe Ihrer personenbezogenen Daten an Dritte erfolgt nicht, es sei denn:",
          [
            "Sie haben ausdrücklich eingewilligt (Art. 6 Abs. 1 lit. a DSGVO),",
            "die Weitergabe ist zur Erfüllung vertraglicher Verpflichtungen erforderlich (Art. 6 Abs. 1 lit. b DSGVO),",
            "wir sind gesetzlich dazu verpflichtet (Art. 6 Abs. 1 lit. c DSGVO), oder",
            "die Weitergabe ist zur Wahrung berechtigter Interessen erforderlich und es besteht kein Grund zur Annahme, dass Sie ein überwiegendes schutzwürdiges Interesse an der Nichtweitergabe Ihrer Daten haben (Art. 6 Abs. 1 lit. f DSGVO).",
          ],
        ],
      },
      {
        title: "8. Speicherdauer",
        blocks: [
          "Wir speichern personenbezogene Daten nur so lange, wie es für die genannten Zwecke erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen. Danach werden die Daten gelöscht.",
        ],
      },
      {
        title: "9. Ihre Rechte",
        blocks: [
          "Sie haben jederzeit das Recht auf:",
          [
            "Auskunft über Ihre bei uns gespeicherten Daten (Art. 15 DSGVO),",
            "Berichtigung unrichtiger oder unvollständiger Daten (Art. 16 DSGVO),",
            "Löschung Ihrer bei uns gespeicherten Daten, soweit keine gesetzlichen Aufbewahrungspflichten entgegenstehen (Art. 17 DSGVO),",
            "Einschränkung der Verarbeitung (Art. 18 DSGVO),",
            "Datenübertragbarkeit (Art. 20 DSGVO),",
            "Widerspruch gegen die Verarbeitung (Art. 21 DSGVO).",
          ],
          "Bitte wenden Sie sich zur Ausübung Ihrer Rechte an den oben genannten Verantwortlichen.",
          "Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Für uns zuständig ist die Berliner Beauftragte für Datenschutz und Informationsfreiheit.",
        ],
      },
      {
        title: "10. Widerruf von Einwilligungen",
        blocks: [
          "Wenn Sie uns eine Einwilligung zur Verarbeitung Ihrer personenbezogenen Daten erteilt haben, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt davon unberührt.",
        ],
      },
      {
        title: "11. Sicherheit",
        blocks: [
          "Wir treffen technische und organisatorische Sicherheitsmaßnahmen, um Ihre Daten vor Manipulation, Verlust, Zerstörung oder dem Zugriff unberechtigter Personen zu schützen. Unsere Sicherheitsmaßnahmen werden regelmäßig entsprechend der technologischen Entwicklung angepasst.",
        ],
      },
      {
        title: "12. Änderungen dieser Datenschutzerklärung",
        blocks: [
          "Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf zu ändern, z. B. bei neuen rechtlichen Anforderungen oder Änderungen unserer Services. Es gilt stets die zum Zeitpunkt Ihres Besuchs aktuelle Version auf unserer Website.",
        ],
      },
    ],
  },
  ru: {
    imprintTitle: "Выходные данные (Impressum)",
    owner: "Владелец: Dipl.-Ing. Gennadi Rouditser",
    contactTitle: "Контакты",
    phone: "Тел.:",
    mobile: "Моб.:",
    emailCoaching: "E-mail (коучинг):",
    emailPlacement: "E-mail (трудоустройство):",
    privacyTitle: "Защита данных",
    translationNote:
      "Это перевод для удобства чтения. Юридически обязательной является немецкая версия этого текста.",
    controllerTitle: "1. Ответственное лицо",
    controllerIntro: "Ответственный за обработку данных на этом сайте:",
    email: "E-mail:",
    sections: [
      {
        title: "2. Сбор и обработка персональных данных",
        blocks: [
          "Мы собираем, обрабатываем и используем ваши персональные данные только в той мере, в какой это необходимо для работы сайта, а также для предоставления нашего контента и услуг.",
          "Персональные данные — это любая информация, относящаяся к идентифицированному или идентифицируемому физическому лицу: например, имя, адрес, адрес электронной почты, номер телефона.",
          "Обработка данных осуществляется на основании ст. 6 абз. 1 п. a (согласие), п. b (исполнение договора), п. c (юридическая обязанность) или п. f (законный интерес) Общего регламента ЕС по защите данных (DSGVO).",
        ],
      },
      {
        title: "3. Хостинг и журналы сервера",
        blocks: [
          "Сайт размещён у компании Netlify, Inc. (Сан-Франциско, США). При открытии сайта хостинг-провайдер обрабатывает технически необходимые данные доступа: IP-адрес, дату и время обращения, открытую страницу, а также сведения о браузере и устройстве.",
          "Обработка осуществляется на основании ст. 6 абз. 1 п. f DSGVO. Наш законный интерес — безопасная и стабильная работа сайта. При этом данные могут передаваться в США.",
        ],
      },
      {
        title: "4. Cookie и локальное хранилище",
        blocks: [
          "Мы не используем аналитические, отслеживающие или рекламные cookie. Сайт устанавливает только один технически необходимый файл cookie («NEXT_LOCALE»), в котором сохраняется выбранный язык. Кроме того, в локальном хранилище вашего браузера отмечается, что язык уже выбран, чтобы окно выбора языка не показывалось повторно.",
          "Правовое основание — § 25 абз. 2 п. 2 TDDDG и ст. 6 абз. 1 п. f DSGVO. Вы можете в любой момент удалить cookie и данные локального хранилища в настройках браузера.",
        ],
      },
      {
        title: "5. Обращение к нам",
        blocks: [
          "Если вы связываетесь с нами (например, по электронной почте, телефону или через WhatsApp), ваши данные сохраняются для обработки запроса и на случай дополнительных вопросов. Мы не передаём эти данные без вашего явного согласия.",
        ],
      },
      {
        title: "6. Ссылки на внешние сервисы",
        blocks: [
          "На сайте есть ссылки на внешние сервисы: Calendly (запись на встречу), WhatsApp, Google Maps, Facebook и Instagram. Это обычные ссылки — содержимое этих сервисов не встроено в наш сайт. Данные передаются соответствующему сервису только после того, как вы нажмёте на такую ссылку. Обработка данных там регулируется политикой конфиденциальности соответствующего сервиса.",
        ],
      },
      {
        title: "7. Передача данных третьим лицам",
        blocks: [
          "Ваши персональные данные не передаются третьим лицам, за исключением случаев, когда:",
          [
            "вы дали на это явное согласие (ст. 6 абз. 1 п. a DSGVO),",
            "передача необходима для исполнения договорных обязательств (ст. 6 абз. 1 п. b DSGVO),",
            "мы обязаны сделать это по закону (ст. 6 абз. 1 п. c DSGVO), или",
            "передача необходима для защиты законных интересов и нет оснований полагать, что ваш заслуживающий защиты интерес в том, чтобы данные не передавались, имеет преимущество (ст. 6 абз. 1 п. f DSGVO).",
          ],
        ],
      },
      {
        title: "8. Срок хранения",
        blocks: [
          "Мы храним персональные данные только до тех пор, пока это необходимо для указанных целей или пока действуют установленные законом сроки хранения. После этого данные удаляются.",
        ],
      },
      {
        title: "9. Ваши права",
        blocks: [
          "Вы в любое время имеете право на:",
          [
            "получение сведений о ваших данных, которые у нас хранятся (ст. 15 DSGVO),",
            "исправление неверных или неполных данных (ст. 16 DSGVO),",
            "удаление ваших данных, если этому не препятствуют установленные законом сроки хранения (ст. 17 DSGVO),",
            "ограничение обработки (ст. 18 DSGVO),",
            "переносимость данных (ст. 20 DSGVO),",
            "возражение против обработки (ст. 21 DSGVO).",
          ],
          "Чтобы воспользоваться своими правами, обратитесь к указанному выше ответственному лицу.",
          "Кроме того, вы вправе подать жалобу в надзорный орган по защите данных (ст. 77 DSGVO). Для нас это уполномоченный по защите данных и свободе информации земли Берлин (Berliner Beauftragte für Datenschutz und Informationsfreiheit).",
        ],
      },
      {
        title: "10. Отзыв согласия",
        blocks: [
          "Если вы дали нам согласие на обработку персональных данных, вы можете в любой момент отозвать его на будущее. Законность обработки, выполненной до отзыва, при этом не затрагивается.",
        ],
      },
      {
        title: "11. Безопасность",
        blocks: [
          "Мы принимаем технические и организационные меры безопасности, чтобы защитить ваши данные от изменения, потери, уничтожения или доступа посторонних лиц. Эти меры регулярно обновляются с учётом развития технологий.",
        ],
      },
      {
        title: "12. Изменения этой политики",
        blocks: [
          "Мы оставляем за собой право при необходимости изменять эту политику — например, при появлении новых требований закона или изменении наших услуг. Действует версия, опубликованная на сайте на момент вашего посещения.",
        ],
      },
    ],
  },
  ua: {
    imprintTitle: "Вихідні дані (Impressum)",
    owner: "Власник: Dipl.-Ing. Gennadi Rouditser",
    contactTitle: "Контакти",
    phone: "Тел.:",
    mobile: "Моб.:",
    emailCoaching: "E-mail (коучинг):",
    emailPlacement: "E-mail (працевлаштування):",
    privacyTitle: "Захист даних",
    translationNote:
      "Це переклад для зручності читання. Юридично обов'язковою є німецька версія цього тексту.",
    controllerTitle: "1. Відповідальна особа",
    controllerIntro: "Відповідальний за обробку даних на цьому сайті:",
    email: "E-mail:",
    sections: [
      {
        title: "2. Збір та обробка персональних даних",
        blocks: [
          "Ми збираємо, обробляємо та використовуємо ваші персональні дані лише тією мірою, якою це необхідно для роботи сайту, а також для надання нашого контенту й послуг.",
          "Персональні дані — це будь-яка інформація, що стосується ідентифікованої або такої, яку можна ідентифікувати, фізичної особи: наприклад, ім'я, адреса, адреса електронної пошти, номер телефону.",
          "Обробка даних здійснюється на підставі ст. 6 абз. 1 п. a (згода), п. b (виконання договору), п. c (юридичний обов'язок) або п. f (законний інтерес) Загального регламенту ЄС про захист даних (DSGVO).",
        ],
      },
      {
        title: "3. Хостинг і журнали сервера",
        blocks: [
          "Сайт розміщено в компанії Netlify, Inc. (Сан-Франциско, США). Під час відкриття сайту хостинг-провайдер обробляє технічно необхідні дані доступу: IP-адресу, дату й час звернення, відкриту сторінку, а також відомості про браузер і пристрій.",
          "Обробка здійснюється на підставі ст. 6 абз. 1 п. f DSGVO. Наш законний інтерес — безпечна та стабільна робота сайту. При цьому дані можуть передаватися до США.",
        ],
      },
      {
        title: "4. Cookie та локальне сховище",
        blocks: [
          "Ми не використовуємо аналітичні, відстежувальні чи рекламні cookie. Сайт встановлює лише один технічно необхідний файл cookie («NEXT_LOCALE»), у якому зберігається обрана мова. Крім того, у локальному сховищі вашого браузера позначається, що мову вже обрано, щоб вікно вибору мови не з'являлося повторно.",
          "Правова підстава — § 25 абз. 2 п. 2 TDDDG та ст. 6 абз. 1 п. f DSGVO. Ви можете будь-коли видалити cookie та дані локального сховища в налаштуваннях браузера.",
        ],
      },
      {
        title: "5. Звернення до нас",
        blocks: [
          "Якщо ви зв'язуєтеся з нами (наприклад, електронною поштою, телефоном або через WhatsApp), ваші дані зберігаються для опрацювання запиту та на випадок додаткових запитань. Ми не передаємо ці дані без вашої явної згоди.",
        ],
      },
      {
        title: "6. Посилання на зовнішні сервіси",
        blocks: [
          "На сайті є посилання на зовнішні сервіси: Calendly (запис на зустріч), WhatsApp, Google Maps, Facebook та Instagram. Це звичайні посилання — вміст цих сервісів не вбудовано в наш сайт. Дані передаються відповідному сервісу лише після того, як ви натиснете на таке посилання. Обробка даних там регулюється політикою конфіденційності відповідного сервісу.",
        ],
      },
      {
        title: "7. Передача даних третім особам",
        blocks: [
          "Ваші персональні дані не передаються третім особам, за винятком випадків, коли:",
          [
            "ви надали на це явну згоду (ст. 6 абз. 1 п. a DSGVO),",
            "передача необхідна для виконання договірних зобов'язань (ст. 6 абз. 1 п. b DSGVO),",
            "ми зобов'язані зробити це за законом (ст. 6 абз. 1 п. c DSGVO), або",
            "передача необхідна для захисту законних інтересів і немає підстав вважати, що ваш вартий захисту інтерес у тому, щоб дані не передавалися, має перевагу (ст. 6 абз. 1 п. f DSGVO).",
          ],
        ],
      },
      {
        title: "8. Строк зберігання",
        blocks: [
          "Ми зберігаємо персональні дані лише доти, доки це необхідно для зазначених цілей або доки діють встановлені законом строки зберігання. Після цього дані видаляються.",
        ],
      },
      {
        title: "9. Ваші права",
        blocks: [
          "Ви будь-коли маєте право на:",
          [
            "отримання відомостей про ваші дані, які в нас зберігаються (ст. 15 DSGVO),",
            "виправлення неправильних або неповних даних (ст. 16 DSGVO),",
            "видалення ваших даних, якщо цьому не перешкоджають встановлені законом строки зберігання (ст. 17 DSGVO),",
            "обмеження обробки (ст. 18 DSGVO),",
            "перенесення даних (ст. 20 DSGVO),",
            "заперечення проти обробки (ст. 21 DSGVO).",
          ],
          "Щоб скористатися своїми правами, зверніться до зазначеної вище відповідальної особи.",
          "Крім того, ви маєте право подати скаргу до наглядового органу із захисту даних (ст. 77 DSGVO). Для нас це уповноважена із захисту даних та свободи інформації землі Берлін (Berliner Beauftragte für Datenschutz und Informationsfreiheit).",
        ],
      },
      {
        title: "10. Відкликання згоди",
        blocks: [
          "Якщо ви надали нам згоду на обробку персональних даних, ви можете будь-коли відкликати її на майбутнє. Законність обробки, виконаної до відкликання, при цьому не зачіпається.",
        ],
      },
      {
        title: "11. Безпека",
        blocks: [
          "Ми вживаємо технічних та організаційних заходів безпеки, щоб захистити ваші дані від зміни, втрати, знищення або доступу сторонніх осіб. Ці заходи регулярно оновлюються з урахуванням розвитку технологій.",
        ],
      },
      {
        title: "12. Зміни цієї політики",
        blocks: [
          "Ми залишаємо за собою право за потреби змінювати цю політику — наприклад, у разі появи нових вимог закону або зміни наших послуг. Діє версія, опублікована на сайті на момент вашого відвідування.",
        ],
      },
    ],
  },
};
