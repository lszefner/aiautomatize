import PageIllustration from "@/components/landing/page-illustration";
import { Briefcase, CheckCircle, PlayCircle, Calendar } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export default function Method() {
  const { t } = useLanguage();

  const steps = [
    {
      title: t.method.steps.discovery.title,
      description: t.method.steps.discovery.description,
      icon: <Briefcase size={40} color="blue" />,
    },
    {
      title: t.method.steps.strategy.title,
      description: t.method.steps.strategy.description,
      icon: <CheckCircle size={40} color="green" />,
    },
    {
      title: t.method.steps.implementation.title,
      description: t.method.steps.implementation.description,
      icon: <PlayCircle size={40} color="purple" />,
    },
    {
      title: t.method.steps.optimization.title,
      description: t.method.steps.optimization.description,
      icon: <Calendar size={40} color="orange" />,
    },
  ];

  return (
    <section className="relative" id="methode">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="pb-12 pt-24 md:pb-20 md:pt-32">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <h1
              className="mb-6 text-5xl font-bold md:text-6xl"
              data-aos="zoom-y-out"
              data-aos-delay={150}
            >
              {t.method.title}
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-gray-700">
              {t.method.subtitle}
            </p>
          </div>
          {/* Steps Section */}
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="mb-4 w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full">
                  {step.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
