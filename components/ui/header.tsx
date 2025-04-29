import { useLanguage } from "@/app/contexts/LanguageContext";
import { PhoneCallIcon } from "lucide-react";
import Logo from "./logo";
import { useState } from "react";
import { PopupModal } from "react-calendly";
import { GB, ES, FR } from "country-flag-icons/react/3x2";

const flagComponents = {
  en: GB,
  es: ES,
  fr: FR,
};

const languageNames = {
  en: "English",
  es: "Español",
  fr: "Français",
};

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [isCalendlyOpen, setCalendlyOpen] = useState(false);

  const handleOpenCalendly = () => {
    setCalendlyOpen(true);
  };

  const FlagIcon = flagComponents[language];

  return (
    <header className="fixed top-2 z-30 w-full md:top-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl bg-white/90 px-3 shadow-lg shadow-black/[0.03] backdrop-blur-sm before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(theme(colors.gray.100),theme(colors.gray.200))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]">
          {/* Site branding */}
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          <ul className="flex space-x-8 p-4 text-black text-base sm:text-lg font-light">
            <li>
              <a href="#top" className="hover:text-gray-600">
                {t.navigation.home}
              </a>
            </li>
            <li>
              <a href="#resultats" className="hover:text-gray-600">
                {t.navigation.results}
              </a>
            </li>
            <li>
              <a href="#methode" className="hover:text-gray-600">
                {t.navigation.method}
              </a>
            </li>
          </ul>

          {/* Desktop sign in links */}
          <ul className="flex flex-1 items-center justify-end gap-6">
            <li className="relative group">
              <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-lg p-2">
                <FlagIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="hidden sm:inline text-sm">
                  {languageNames[language]}
                </span>
              </button>
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 transform origin-top-right scale-95 group-hover:scale-100">
                {Object.entries(languageNames).map(([lang, name]) => {
                  const Flag =
                    flagComponents[lang as keyof typeof flagComponents];
                  return (
                    <button
                      key={lang}
                      onClick={() =>
                        setLanguage(lang as keyof typeof flagComponents)
                      }
                      className={`flex items-center gap-2 w-full px-4 py-3 hover:bg-gray-100 transition-colors duration-150 ${
                        language === lang ? "text-blue-500 bg-blue-50" : ""
                      }`}
                    >
                      <Flag className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span className="text-sm font-medium">{name}</span>
                    </button>
                  );
                })}
              </div>
            </li>
            <li className="hidden sm:block">
              <button
                className="btn group mb-4 w-full bg-gradient-to-t from-blue-600 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                onClick={handleOpenCalendly}
              >
                <span className="relative inline-flex items-center">
                  {t.navigation.contact}
                  <span className="ml-1 tracking-normal text-blue-300 transition-transform group-hover:translate-x-0.5">
                    <PhoneCallIcon width={16} height={16} />
                  </span>
                </span>
              </button>
              {isCalendlyOpen && (
                <PopupModal
                  url="https://calendly.com/liamszefner/30min"
                  rootElement={
                    (typeof document !== "undefined" &&
                      document.getElementById("root")) ||
                    document.body
                  }
                  open={isCalendlyOpen}
                  onModalClose={() => setCalendlyOpen(false)}
                />
              )}
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
