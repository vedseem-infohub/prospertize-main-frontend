import type { Metadata } from "next";
import LeaderProfileLayout from "../../components/LeaderProfileLayout";

export const metadata: Metadata = {
  title: "Prabhakar | ProsPertize",
  description:
    "Learn about Prabhakar and his operating perspective across QSR, multiplex, guest flow and high-volume service operations.",
};

export default function PrabhakarProfilePage() {
  return (
    <LeaderProfileLayout
      path="/prabhakar"
      name="Prabhakar"
      role="Co-Founder & Operational Advisor"
      description="Learn about Prabhakar and his operating perspective across QSR, multiplex, guest flow and high-volume service operations."
      image="/prabhakar.jpg"
      imageAlt="Prabhakar"
      paragraphs={[
        "Prabhakar brings an operating perspective across QSR, multiplex and high-volume service environments, connecting guest flow, commercial priorities, facilities and day-to-day execution.",
      ]}
    />
  );
}
