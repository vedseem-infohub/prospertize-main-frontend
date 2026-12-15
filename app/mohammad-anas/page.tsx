import type { Metadata } from "next";
import LeaderProfileLayout from "../../components/LeaderProfileLayout";

export const metadata: Metadata = {
  title: "Mohammad Anas | ProsPertize",
  description:
    "Learn about Mohammad Anas and his operating experience across QSR, restaurant launches, multi-unit leadership and practical system development.",
};

export default function MohammadAnasProfilePage() {
  return (
    <LeaderProfileLayout
      path="/mohammad-anas"
      name="Mohammad Anas"
      role="Co-Founder & Strategic Advisor"
      description="Learn about Mohammad Anas and his operating experience across QSR, restaurant launches, multi-unit leadership and practical system development."
      image="/mohammad-anas.jpg"
      imageAlt="Mohammad Anas"
      paragraphs={[
        "Mohammad Anas brings three decades of experience across frontline QSR operations, multi-unit leadership, restaurant launches, performance improvement and operating-system development.",
        "He works directly with founders and senior teams to connect operating judgment with practical execution.",
      ]}
    />
  );
}
