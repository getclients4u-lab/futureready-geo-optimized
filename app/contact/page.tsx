import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a Growth Readiness Assessment with FutureReady Advisors. We'll identify your biggest constraints and show you what a path forward looks like.",
  openGraph: {
    title: "Contact — FutureReady Advisors",
    description:
      "Schedule a Growth Readiness Assessment. We'll identify your constraints and outline a path forward.",
  },
};

export default function ContactPage() {
  return <ContactForm />;
}
