import PageIllustration from "@/components/landing/page-illustration";
import { Briefcase, CheckCircle, PlayCircle, Calendar } from "lucide-react";
import { useState } from "react";

export default function Method() {
  const steps = [
    {
      title: "Premier Contact",
      description:
        "Nous analysons vos processus métiers actuels pour identifier les zones à optimiser et automatiser.",
      icon: <Briefcase size={40} color="blue" />,
    },
    {
      title: "Identification des Cas d'Usage",
      description:
        "Après avoir compris les flux de travail existants, nous élaborons un plan étape par étape pour atteindre les objectifs fixés.",
      icon: <CheckCircle size={40} color="green" />,
    },
    {
      title: "Création d'une Démo",
      description:
        "Avec l'audit et la stratégie en place, nous mettons en œuvre le système à l'aide des outils et plateformes nécessaires.",
      icon: <PlayCircle size={40} color="purple" />,
    },
    {
      title: "Planification du Projet",
      description:
        "Après validation de la version finale, nous activons le système et ajustons en continu pour des résultats optimaux.",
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
              Notre Méthode de Travail
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-gray-700">
              Notre processus en plusieurs étapes garantit une mise en œuvre
              fluide et efficace de l'automatisation alimentée par l'IA pour
              votre entreprise.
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
