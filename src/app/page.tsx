"use client";

import { CommunityScheduleSection } from "@/features/home/components/community-schedule-section";
import { HomePage } from "@/features/home/components/home-page";
import { ReadingTracksSection } from "@/features/home/components/reading-tracks-section";

export default function Page() {
  return (
    <>
      <HomePage />
      <ReadingTracksSection />
      <CommunityScheduleSection />
    </>
  );
}
