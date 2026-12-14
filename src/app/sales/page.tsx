"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bike, ExternalLink, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  getBikeListings,
  type SanityBikeListing,
} from "@/sanity/lib/bikeListings";

export default function SalesPage() {
  const [bikes, setBikes] = useState<SanityBikeListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const loadBikes = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setBikes(await getBikeListings());
    } catch (queryError) {
      console.error("Failed to fetch bike listings:", queryError);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBikes();
  }, [loadBikes, reloadKey]);

  return (
    <div className="py-12 px-4 lg:px-8">
      <div className="container mx-auto">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Badge className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30 px-4 py-1 mb-4">
            Used Bikes
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pre-Owned Bikes in Umtentweni
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Ask Clive about current pre-owned stock, the bike&apos;s condition, recent work and
            test ride or collection arrangements in Umtentweni.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="glass-card overflow-hidden" aria-busy="true">
                <div className="aspect-[4/3] animate-pulse bg-white/5" />
                <div className="p-5 space-y-3">
                  <div className="h-5 animate-pulse rounded bg-white/10" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-white/10" />
                </div>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="glass-card p-8 text-center">
            <h2 className="text-xl font-semibold text-white">Bike listings could not be loaded</h2>
            <p className="text-zinc-400 mt-2 mb-5">Check your connection, then try again.</p>
            <Button className="btn-primary" onClick={() => setReloadKey((key) => key + 1)}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Retry
            </Button>
          </div>
        ) : bikes.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <Bike className="mx-auto mb-4 h-10 w-10 text-[#22c55e]" />
            <h2 className="text-xl font-semibold text-white">No bikes are listed right now</h2>
            <p className="text-zinc-400 mt-2 mb-6">
              Ask Clive about current stock or browse BikeHub for available used bikes.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/contact?service=Bike%20Sales" className="btn-primary inline-flex items-center justify-center px-5 py-3">
                Ask About Bike Sales
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a
                href="https://bikehub.co.za"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center px-5 py-3"
              >
                Browse BikeHub
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((bike) => (
              <Card key={bike._id} className="glass-card glass-card-hover overflow-hidden">
                {bike.imageUrl ? (
                  <img
                    src={bike.imageUrl}
                    alt={bike.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="aspect-[4/3] flex items-center justify-center bg-white/5">
                    <Bike className="h-12 w-12 text-zinc-600" aria-hidden="true" />
                    <span className="sr-only">No image available</span>
                  </div>
                )}
                <div className="p-5">
                  {bike.featured ? (
                    <Badge className="mb-3 bg-[#22c55e] text-black">Featured</Badge>
                  ) : null}
                  <h2 className="font-semibold text-white">{bike.title}</h2>
                  <p className="mt-2 text-xl font-bold text-[#22c55e]">
                    R{bike.price.toLocaleString("en-ZA")}
                  </p>
                  {bike.description ? (
                    <p className="mt-3 text-sm text-zinc-400">{bike.description}</p>
                  ) : null}
                  <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                    <span>{bike.category}</span>
                    {bike.year ? <span>{bike.year}</span> : null}
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(`Bike Sales - ${bike.title}`)}`}
                    className="btn-primary mt-5 flex w-full items-center justify-center px-4 py-3"
                  >
                    Inquire About This Bike
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
