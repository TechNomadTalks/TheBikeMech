import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cycling Events and Mechanical Support",
  description: "Find race event support from The Bike Mech for Sani2c, Go2Berg, Berg n Bush and local rides.",
  alternates: { canonical: "/events" },
};

export default function EventsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
