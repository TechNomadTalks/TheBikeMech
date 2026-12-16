import type { Metadata } from "next";
import { headers } from "next/headers";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { BackToTopButton } from "@/components/shared/back-to-top";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://the-bike-mech.vercel.app";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "The Bike Mech | Professional Bicycle Repair Services",
  description: "Professional bicycle repair and maintenance services in Umtentweni, South Coast KwaZulu-Natal. From basic tune-ups to custom builds, we keep your ride smooth and safe. Event support for Sani2c, Go2Berg, Berg n Bush.",
  keywords: ["bicycle repair", "bike mechanic", "Umtentweni", "South Coast", "KwaZulu-Natal", "South Africa", "bike service", "cycle repair", "mountain bike", "road bike", "Sani2c"],
  authors: [{ name: "The Bike Mech" }],
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: "The Bike Mech | Professional Bicycle Repair Services",
    description: "Professional bicycle repair and maintenance services on the South Coast of KwaZulu-Natal.",
    url: siteUrl,
    siteName: "The Bike Mech",
    type: "website",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "The Bike Mech bicycle repair workshop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Bike Mech | Professional Bicycle Repair Services",
    description: "Professional bicycle repair and maintenance services on the South Coast of KwaZulu-Natal.",
    images: ["/images/logo.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const pathname = requestHeaders.get("x-pathname");
  const isStudio = pathname === "/studio" || pathname?.startsWith("/studio/");

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col"
      >
        {isStudio ? (
          children
        ) : (
          <MotionConfig
            reducedMotion="user"
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Navbar />
            <main className="flex-1 relative z-10 pt-16 lg:pt-20">
              {children}
            </main>
            <Footer />
            <BackToTopButton />
            <WhatsAppButton />
            <Toaster />
          </MotionConfig>
        )}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
