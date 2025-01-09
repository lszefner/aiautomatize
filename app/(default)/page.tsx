"use client";

import Hero from "@/components/landing/hero-home";
import FeaturesPlanet from "@/components/landing/features-planet";
import LargeTestimonial from "@/components/landing/large-testimonial";
import Cta from "@/components/landing/cta";
import Method from "@/components/landing/method";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesPlanet />
      <Method />
      <LargeTestimonial />
      <Cta />
    </>
  );
}
