// "use client";

import { useRouter, usePathname } from "next/navigation";

// Liste der verfügbaren Sprachen mit vollem Namen und Kürzel
const languages = [
  { locale: "de", name: "Deutsch" },
  { locale: "ru", name: "Русский" },
  { locale: "ua", name: "Українська" },
];

interface LanguageModalProps {
  onClose: () => void;
  restOfPath: string;
}

export default function LanguageModal({
  onClose,
  restOfPath,
}: LanguageModalProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Bestimmt die aktuelle Lokalisierung (z.B. 'de' oder 'en')
  const parts = pathname?.split("/") || [];
  const currentLocale = languages.some((lang) => lang.locale === parts[1])
    ? parts[1]
    : "de";

  const switchLanguage = (newLocale: string) => {
    // Navigiert zur neuen Sprache
    router.push(`/${newLocale}/${restOfPath}`);
    // Schließt das Modal und speichert im LocalStorage über die onClose Funktion
    onClose();
  };

  const currentLangName =
    languages.find((lang) => lang.locale === currentLocale)?.name || "Deutsch";

  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-[1000] p-4">
      <div className="bg-white/85 backdrop-blur-sm p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center transform transition-all duration-300 opacity-100">
        <h3 className="text-2xl font-bold mb-4 text-[#2C4366]">
          Bitte wählen Sie Ihre bevorzugte Sprache
        </h3>
        <p className="mb-5"></p>

        <div className="grid grid-cols-1 gap-5">
          {languages.map(({ locale, name }) => (
            <button
              key={locale}
              onClick={() => switchLanguage(locale)}
              className={`py-3 px-2 rounded-lg font-semibold cursor-pointer ${
                locale === currentLocale
                  ? "bg-[#2C4366] text-white"
                  : "bg-gray-100 text-[#2C4366] hover:bg-[#2C4366] hover:text-white"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <button
          onClick={() => onClose()}
          className="mt-6 text-sm text-gray-500  hover:text-gray-700 cursor-pointer"
        >
          Weiter in {currentLangName}
        </button>
      </div>
    </div>
  );
}
