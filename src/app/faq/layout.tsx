import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bike Repair FAQ",
  description: "Answers about bicycle repairs, service times, warranties, bookings, and used bike sales.",
  alternates: { canonical: "/faq" },
};

export default function FaqLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
