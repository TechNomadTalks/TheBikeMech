import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bicycle Repair and Maintenance Services",
  description: "Book tune-ups, full services, brake and gear repairs, puncture fixes, custom builds, and emergency support.",
  alternates: { canonical: "/services" },
};

export default function ServicesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
