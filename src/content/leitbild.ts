type LeitbildContent = {
  title: string;
  paragraphs: string[];
  goalsTitle: string;
  goals: string[];
};

export const LEITBILD: Record<"de" | "ru" | "ua", LeitbildContent> = {
  de: {
    title:
      "Wir sind der Berufsverband privater Arbeitsvermittler und Arbeitsmarktdienstleister.",
    paragraphs: [
      "Wir sind ein Verband von Arbeitsmarktakteuren und setzen uns dafür ein, die Interessen unserer Mitglieder bei der Erbringung von Arbeitsmarktdienstleistungen zu wahren, zu bündeln und zu fördern. Wir vereinen Arbeits- und Personalvermittler, Personalberater, Bildungsdienstleister, Leistungsträger, Vereinigungen und Verbände, mit dem Ziel einer langfristigen, zuverlässigen und partnerschaftlichen Zusammenarbeit zum gegenseitigen Nutzen. Die Mitglieder unseres Berufsverbandes sind leistungsstarke Dienstleister und Partner für Arbeitsuchende, Arbeitnehmer, Arbeitgeber und der Institutionen des Arbeitsmarktes.",
      "Unser Verband versteht sich als Vertreter der Interessen seiner Mitglieder gegenüber Politik, Wirtschaft und Verwaltung.",
      "Wir sind ein Netzwerk von Arbeitsmarktakteuren und pflegen einen partnerschaftlichen und kooperativen Umgang untereinander. Dabei handeln wir wirtschaftlich, sparsam und nachhaltig. Wir wirken auf soziale Entwicklungen ein und beeinflussen den Arbeitsmarkt mit unseren Leistungen positiv. Wir kennen unsere Verantwortung gegenüber der Gesellschaft und stellen unsere fachlichen und sozialen Kompetenzen unter Beachtung der gesetzlichen Rahmenbedingungen zur Verfügung.",
      "Wir fördern die Entwicklung neuer Dienstleistungen und die Erschließung neuer Handlungsfelder für unsere Mitglieder. Eine hohe Qualität und Seriosität, eine stete Kundenorientierung und Toleranz sowie eine ganzheitliche Sichtweise unter Beachtung des gesamten sozialen Umfeldes sind Grundsätze unseres Handelns. Besonderen Wert legen wir auf eine vertrauensvolle und nachhaltige Zusammenarbeit mit unseren Mitgliedern und deren Partnern. Selbst stets lernend, wollen wir unseren Erfahrungsschatz weitergeben und uns gemeinsam weiterentwickeln.",
    ],
    goalsTitle: "Unsere gemeinsamen Ziele:",
    goals: [
      "Durch intensive Kooperationen fördern wir die Erbringung qualitativ hochwertiger Dienstleistungen.",
      "Die so geschaffenen Synergien am Arbeitsmarkt tragen zum wirtschaftlichen Erfolg unserer Mitglieder und deren Kunden bei.",
      "Interessenvertretung der Mitglieder und deren Kunden.",
      "Mitwirkung bei der Gestaltung der Arbeitsmarktpolitik, zielgerichtete Kontakte mit politischen Entscheidungsträgern auf regionaler und auf Bundesebene und mit anderen Arbeitsmarktakteuren.",
      "Einsatz für Wettbewerbsgleichheit.",
      "Mitwirkung bei der Lösung der Herausforderungen des Arbeitsmarktes.",
    ],
  },
  ru: {
    title:
      "Мы — профессиональное объединение частных агентств по трудоустройству и поставщиков услуг на рынке труда.",
    paragraphs: [
      "Мы — объединение участников рынка труда и выступаем за то, чтобы защищать, объединять и продвигать интересы наших членов при оказании услуг на рынке труда. Мы объединяем агентства по трудоустройству и подбору персонала, кадровых консультантов, образовательные организации, ведомства, ассоциации и союзы ради долгосрочного, надёжного и партнёрского сотрудничества к взаимной выгоде. Члены нашего объединения — сильные поставщики услуг и партнёры для соискателей, работников, работодателей и институтов рынка труда.",
      "Наше объединение представляет интересы своих членов перед политикой, бизнесом и органами управления.",
      "Мы — сеть участников рынка труда и поддерживаем партнёрские, основанные на сотрудничестве отношения друг с другом. При этом мы действуем экономно, бережливо и с расчётом на долгую перспективу. Мы влияем на социальные процессы и своей работой положительно воздействуем на рынок труда. Мы осознаём свою ответственность перед обществом и предоставляем свои профессиональные и социальные компетенции с соблюдением требований закона.",
      "Мы содействуем развитию новых услуг и освоению новых направлений деятельности для наших членов. Высокое качество и добросовестность, постоянная ориентация на клиента и терпимость, а также целостный взгляд с учётом всего социального окружения — принципы нашей работы. Особое значение мы придаём доверительному и долгосрочному сотрудничеству с нашими членами и их партнёрами. Постоянно учась сами, мы хотим передавать накопленный опыт и развиваться вместе.",
    ],
    goalsTitle: "Наши общие цели:",
    goals: [
      "Благодаря тесному сотрудничеству мы содействуем оказанию услуг высокого качества.",
      "Возникающая на рынке труда синергия способствует экономическому успеху наших членов и их клиентов.",
      "Представление интересов членов объединения и их клиентов.",
      "Участие в формировании политики на рынке труда, целенаправленные контакты с лицами, принимающими политические решения на региональном и федеральном уровне, и с другими участниками рынка труда.",
      "Отстаивание равных условий конкуренции.",
      "Участие в решении задач, стоящих перед рынком труда.",
    ],
  },
  ua: {
    title:
      "Ми — професійне об'єднання приватних агенцій з працевлаштування та постачальників послуг на ринку праці.",
    paragraphs: [
      "Ми — об'єднання учасників ринку праці й виступаємо за те, щоб захищати, об'єднувати та просувати інтереси наших членів під час надання послуг на ринку праці. Ми об'єднуємо агенції з працевлаштування та підбору персоналу, кадрових консультантів, освітні організації, відомства, асоціації та спілки заради довгострокової, надійної та партнерської співпраці на взаємну користь. Члени нашого об'єднання — сильні постачальники послуг і партнери для шукачів роботи, працівників, роботодавців та інституцій ринку праці.",
      "Наше об'єднання представляє інтереси своїх членів перед політикою, бізнесом та органами управління.",
      "Ми — мережа учасників ринку праці й підтримуємо партнерські відносини, засновані на співпраці. При цьому ми діємо економно, ощадливо та з розрахунком на довгу перспективу. Ми впливаємо на соціальні процеси і своєю роботою позитивно впливаємо на ринок праці. Ми усвідомлюємо свою відповідальність перед суспільством і надаємо свої професійні та соціальні компетенції з дотриманням вимог закону.",
      "Ми сприяємо розвитку нових послуг та освоєнню нових напрямів діяльності для наших членів. Висока якість і сумлінність, постійна орієнтація на клієнта й толерантність, а також цілісний погляд з урахуванням усього соціального оточення — принципи нашої роботи. Особливого значення ми надаємо довірливій та довгостроковій співпраці з нашими членами та їхніми партнерами. Постійно навчаючись самі, ми хочемо передавати набутий досвід і розвиватися разом.",
    ],
    goalsTitle: "Наші спільні цілі:",
    goals: [
      "Завдяки тісній співпраці ми сприяємо наданню послуг високої якості.",
      "Синергія, що виникає на ринку праці, сприяє економічному успіху наших членів та їхніх клієнтів.",
      "Представництво інтересів членів об'єднання та їхніх клієнтів.",
      "Участь у формуванні політики на ринку праці, цілеспрямовані контакти з особами, які ухвалюють політичні рішення на регіональному та федеральному рівні, та з іншими учасниками ринку праці.",
      "Відстоювання рівних умов конкуренції.",
      "Участь у розв'язанні завдань, що стоять перед ринком праці.",
    ],
  },
};
