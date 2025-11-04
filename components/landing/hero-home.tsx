"use client";

import Image from "next/image";
import PageIllustration from "@/components/landing/page-illustration";
import Avatar01 from "@/public/images/avatar-01.jpg";
import Avatar02 from "@/public/images/avatar-02.jpg";
import Avatar03 from "@/public/images/avatar-03.jpg";
import Avatar04 from "@/public/images/avatar-04.jpg";
import Avatar05 from "@/public/images/avatar-05.jpg";
import Avatar06 from "@/public/images/avatar-06.jpg";
import { ReactTyped } from "react-typed";
import BusinessCategories from "./business-categories";
import { useState } from "react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export default function HeroHome() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [emailSuccess, setEmailSuccess] = useState("");
  const { t, language } = useLanguage();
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
              {t.hero.title} <br />
              <span className="hidden sm:inline">
                <ReactTyped
                  strings={[
                    t.hero.typed.first,
                    t.hero.typed.second,
                    t.hero.typed.third,
                    t.hero.typed.fourth,
                  ]}
                  typeSpeed={60}
                  backSpeed={50}
                  backDelay={2000}
                  loop
                />
              </span>{" "}
            </h1>

            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-lg text-gray-700"
                data-aos="zoom-y-out"
                data-aos-delay={300}
              >
                {t.hero.subtitle}
              </p>
              <div className="relative before:absolute before:inset-0 before:border-y before:[border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1]">
                <div
                  className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center"
                  data-aos="zoom-y-out"
                  data-aos-delay={450}
                >
                  <form
                    className="flex w-full flex-row flex-nowrap items-center bg-white/60 backdrop-blur-md rounded-xl shadow-xl p-1 sm:p-2 border border-slate-200/60 ring-1 ring-blue-100"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setEmailError("");
                      setEmailSuccess("");
                      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                      if (!emailRegex.test(email)) {
                        setEmailError(t.hero.emailError);
                        return;
                      }
                      try {
                        const res = await fetch("/api/proxy-email", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            email,
                            language,
                          }),
                        });

                        const data = await res.json();

                        if (!res.ok) {
                          throw new Error(data.error || "Failed to send");
                        }

                        setEmailSuccess(t.hero.emailSuccess);
                        setEmail("");
                      } catch (err: any) {
                        setEmail("");
                        setEmailError(err.message || t.hero.emailServerError);
                      }
                    }}
                  >
                    <input
                      type="email"
                      className={`flex-1 min-w-0 rounded-l-xl border-0 bg-white/70 px-3 sm:px-5 py-2 sm:py-3 text-base sm:text-lg shadow-none focus:bg-white/90 focus:ring-2 focus:ring-blue-400/70 transition-all duration-200 outline-none ${!email && emailError ? "text-red-600 placeholder-red-500" : !email && emailSuccess ? "text-green-600 placeholder-green-500" : "text-slate-800 placeholder-slate-400"}`}
                      placeholder={
                        emailError
                          ? emailError
                          : emailSuccess
                            ? emailSuccess
                            : t.hero.emailPlaceholder
                      }
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                    />
                    <button
                      type="submit"
                      className="rounded-r-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-blue-400 text-white font-bold px-4 py-3 text-base sm:text-md shadow-md hover:from-blue-700 hover:to-blue-500 hover:scale-105 active:scale-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 whitespace-nowrap overflow-hidden truncate min-w-[90px] max-w-[50vw] ml-2"
                    >
                      <span className="flex items-center gap-2">
                        {t.hero.emailSendButton}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </span>
                    </button>
                  </form>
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
