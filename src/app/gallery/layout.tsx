import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workshop Gallery",
  description: "View bicycle repairs, custom builds, workshop work, and event support from The Bike Mech.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
