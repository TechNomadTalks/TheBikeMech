import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact and Book a Bike Service",
  description: "Book bicycle repairs or ask Clive about service options at The Bike Mech in Umtentweni.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
