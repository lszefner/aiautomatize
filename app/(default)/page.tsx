"use client";

import Hero from "@/components/landing/hero-home";
import BusinessCategories from "@/components/landing/business-categories";
import FeaturesPlanet from "@/components/landing/features-planet";
import LargeTestimonial from "@/components/landing/large-testimonial";
import Cta from "@/components/landing/cta";
import ServicesTab from "@/components/landing/services";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesPlanet />
      <LargeTestimonial />
      <Cta />
    </>
  );
}
