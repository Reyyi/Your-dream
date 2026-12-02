import type { Metadata } from "next";
import { TimeCapsuleExperience } from "@/components/ui/TimeCapsuleExperience";

export const metadata: Metadata = {
  title: "Kapsul Waktu | Your Dream",
  description:
    "Tempat nyimpen pesan, harapan, dan cerita buat dirimu di masa depan.",
};

export default function TimeCapsulePage() {
  return <TimeCapsuleExperience />;
}
