import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pre-Owned Bikes for Sale",
  description: "Browse current pre-owned bicycle listings or ask Clive about used bike stock in Umtentweni.",
  alternates: { canonical: "/sales" },
};

export default function SalesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
