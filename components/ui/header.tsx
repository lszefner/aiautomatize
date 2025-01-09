import { PhoneCallIcon } from "lucide-react";
import Logo from "./logo";
import { useState } from "react";
import { PopupModal } from "react-calendly";

export default function Header() {
  const [isCalendlyOpen, setCalendlyOpen] = useState(false);

  const handleOpenCalendly = () => {
    setCalendlyOpen(true);
  };

  return (
    <header className="fixed top-2 z-30 w-full md:top-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl bg-white/90 px-3 shadow-lg shadow-black/[0.03] backdrop-blur-sm before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(theme(colors.gray.100),theme(colors.gray.200))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]">
          {/* Site branding */}
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          <ul className="flex space-x-8 p-4 text-black text-lg font-light">
            <li className="relative">
              <a href="#top" className="hover:text-gray-600">
                Accueil
              </a>
            </li>
            <li>
              <a href="#resultats" className="hover:text-gray-600">
                Nos Résultats
              </a>
            </li>
            <li>
              <a href="#methode" className="hover:text-gray-600">
                Notre méthode
              </a>
            </li>
          </ul>

          {/* Desktop sign in links */}
          <ul className="flex flex-1 items-center justify-end gap-3">
            <li>
              <button
                className="btn group mb-4 w-full bg-gradient-to-t from-blue-600 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                onClick={handleOpenCalendly}
              >
                <span className="relative inline-flex items-center">
                  Contactez nous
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
