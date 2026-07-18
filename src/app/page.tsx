"use client";

import { Beat01 } from "@/components/beat-01";
import { LandingExperience } from "@/components/landing-experience";
import { SelectedWork } from "@/components/selected-work";
import { LandingCta } from "@/components/landing-cta";

export default function Home() {
  return (
    <>
      <Beat01 />
      <LandingExperience />
      <SelectedWork />
      <LandingCta />
    </>
  );
}
