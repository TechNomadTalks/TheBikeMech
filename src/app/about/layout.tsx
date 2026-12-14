import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Clive and The Bike Mech",
  description: "Meet Clive, the South Coast bicycle mechanic serving Umtentweni and local cycling events.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
