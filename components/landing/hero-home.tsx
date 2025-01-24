import Image from "next/image";
import PageIllustration from "@/components/landing/page-illustration";
import Avatar01 from "@/public/images/avatar-01.jpg";
import Avatar02 from "@/public/images/avatar-02.jpg";
import Avatar03 from "@/public/images/avatar-03.jpg";
import Avatar04 from "@/public/images/avatar-04.jpg";
import Avatar05 from "@/public/images/avatar-05.jpg";
import Avatar06 from "@/public/images/avatar-06.jpg";
import { ReactTyped } from "react-typed";
import { PhoneCall } from "lucide-react";
import BusinessCategories from "./business-categories";
import { PopupModal } from "react-calendly";
import { useState } from "react";

export default function HeroHome() {
  const [isCalendlyOpen, setCalendlyOpen] = useState(false);

  const handleOpenCalendly = () => {
    setCalendlyOpen(true);
  };

  return (
    <section className="relative" id="top">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="pb-12 pt-32 md:pb-20 md:pt-40">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <div
              className="mb-6 border-y [border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1]"
              data-aos="zoom-y-out"
            >
              <div className="-mx-0.5 flex justify-center -space-x-3">
                <Image
                  className="box-content rounded-full border-2 border-gray-50"
                  src={Avatar01}
                  width={32}
                  height={32}
                  alt="Avatar 01"
                />
                <Image
                  className="box-content rounded-full border-2 border-gray-50"
                  src={Avatar02}
                  width={32}
                  height={32}
                  alt="Avatar 02"
                />
                <Image
                  className="box-content rounded-full border-2 border-gray-50"
                  src={Avatar03}
                  width={32}
                  height={32}
                  alt="Avatar 03"
                />
                <Image
                  className="box-content rounded-full border-2 border-gray-50"
                  src={Avatar04}
                  width={32}
                  height={32}
                  alt="Avatar 04"
                />
                <Image
                  className="box-content rounded-full border-2 border-gray-50"
                  src={Avatar05}
                  width={32}
                  height={32}
                  alt="Avatar 05"
                />
                <Image
                  className="box-content rounded-full border-2 border-gray-50"
                  src={Avatar06}
                  width={32}
                  height={32}
                  alt="Avatar 06"
                />
              </div>
            </div>
            <h1
              className="mb-6 border-y text-5xl font-bold [border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1] lg:text-6xl"
              data-aos="zoom-y-out"
              data-aos-delay={150}
            >
              Boostez vos ventes avec l'IA : <br />
              <ReactTyped
                strings={[
                  "Gestion des stocks automatisée",
                  "Recommandations produits intelligentes",
                  "Chatbots pour e-commerce",
                  "Suivi des commandes optimisé",
                ]}
                typeSpeed={60}
                backSpeed={50}
                backDelay={2000}
                loop
              />{" "}
            </h1>

            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-lg text-gray-700"
                data-aos="zoom-y-out"
                data-aos-delay={300}
              >
                Développez votre entreprise en ligne grâce à des outils
                automatisés pour transformer vos visiteurs en clients. Nous vous
                aidons à générer plus de revenus tout en économisant du temps.
                Parlez avec un expert dès aujourd'hui.
              </p>
              <div className="relative before:absolute before:inset-0 before:border-y before:[border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1]">
                <div
                  className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center"
                  data-aos="zoom-y-out"
                  data-aos-delay={450}
                >
                  <button
                    onClick={handleOpenCalendly}
                    className="btn group mb-4 w-full bg-gradient-to-t from-blue-600 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                  >
                    <span className="relative inline-flex items-center font-bold text-lg">
                      Discutons de vos besoins
                      <span className="ml-1 tracking-normal text-blue-300 transition-transform group-hover:translate-x-0.5">
                        <PhoneCall />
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
                </div>
              </div>
            </div>
          </div>
          {/* Hero image */}
          <BusinessCategories />
        </div>
      </div>
    </section>
  );
}
