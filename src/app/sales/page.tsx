"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bike, ExternalLink, RefreshCw, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  getBikeListings,
  type SanityBikeListing,
} from "@/sanity/lib/bikeListings";

export default function SalesPage() {
  const [bikes, setBikes] = useState<SanityBikeListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [selectedBike, setSelectedBike] = useState<SanityBikeListing | null>(null);

  useEffect(() => {
    let active = true;
    getBikeListings()
      .then((listings) => {
        if (active) setBikes(listings);
      })
      .catch((queryError: unknown) => {
        if (!active) return;
        console.error("Failed to fetch bike listings:", queryError);
        setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const retryLoadingBikes = () => {
    setError(false);
    setLoading(true);
    setReloadKey((key) => key + 1);
  };

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(bikes.map((bike) => bike.category).filter((item): item is string => !!item)))],
    [bikes],
  );

  const filteredBikes = bikes.filter((bike) => {
    const matchesCategory = category === "All" || bike.category === category;
    const matchesStatus = status === "All" || bike.status === status;
    return matchesCategory && matchesStatus;
  });

  return (
    <div className="py-12 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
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
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="glass-card overflow-hidden" aria-busy="true">
                <div className="aspect-[4/3] bg-white/5" />
                <div className="p-5 space-y-3">
                  <div className="h-5 rounded bg-white/10" />
                  <div className="h-4 w-1/3 rounded bg-white/10" />
                </div>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="glass-card p-8 text-center">
            <h2 className="text-xl font-semibold text-white">Bike listings could not be loaded</h2>
            <p className="text-zinc-400 mt-2 mb-5">Check your connection, then try again.</p>
            <Button className="btn-primary" onClick={retryLoadingBikes}>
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
          <>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm text-zinc-400">Category</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((item) => (
                    <Button
                      key={item}
                      size="sm"
                      variant={category === item ? "default" : "outline"}
                      className={category === item ? "btn-primary" : "btn-secondary"}
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm text-zinc-400">Availability</p>
                <div className="flex flex-wrap gap-2">
                  {["All", "available", "reserved", "sold"].map((item) => (
                    <Button
                      key={item}
                      size="sm"
                      variant={status === item ? "default" : "outline"}
                      className={status === item ? "btn-primary" : "btn-secondary"}
                      onClick={() => setStatus(item)}
                    >
                      {item === "All" ? "All" : item[0].toUpperCase() + item.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            {filteredBikes.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <Bike className="mx-auto mb-4 h-10 w-10 text-zinc-500" />
                <h2 className="text-xl font-semibold text-white">No bikes match these filters</h2>
                <Button className="btn-secondary mt-5" onClick={() => { setCategory("All"); setStatus("All"); }}>
                  Clear Filters
                </Button>
              </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBikes.map((bike) => (
              <Card key={bike._id} className="glass-card glass-card-hover overflow-hidden">
                {bike.imageUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedBike(bike)}
                    className="w-full"
                    aria-label={`View details and photos for ${bike.title}`}
                  >
                    <img
                      src={bike.imageUrl}
                      alt={bike.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </button>
                ) : (
                  <div className="aspect-[4/3] flex items-center justify-center bg-white/5">
                    <Bike className="h-12 w-12 text-zinc-600" aria-hidden="true" />
                    <span className="sr-only">No image available</span>
                  </div>
                )}
                <div className="p-5">
                  <Badge
                    className={
                      bike.status === "available"
                        ? "mb-3 bg-[#22c55e] text-black"
                        : bike.status === "reserved"
                          ? "mb-3 bg-amber-500 text-black"
                          : "mb-3 bg-zinc-700 text-zinc-200"
                    }
                  >
                    {bike.status === "available" ? "Available" : bike.status === "reserved" ? "Reserved" : "Sold"}
                  </Badge>
                  <h2 className="font-semibold text-white">{bike.title}</h2>
                  <p className="mt-2 text-xl font-bold text-[#22c55e]">
                    R{bike.price.toLocaleString("en-ZA")}
                  </p>
                  {bike.description ? (
                    <p className="mt-3 line-clamp-3 text-sm text-zinc-400">{bike.description}</p>
                  ) : null}
                  <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                    <span>{bike.category || "Pre-owned"}</span>
                    {bike.year ? <span>{bike.year}</span> : null}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="btn-secondary mt-4 w-full"
                    onClick={() => setSelectedBike(bike)}
                  >
                    View Details
                  </Button>
                  <Link
                    href={`/contact?service=${encodeURIComponent("Bike Purchase Inquiry")}&item=${encodeURIComponent(`${bike.title} - R${bike.price.toLocaleString("en-ZA")}`)}`}
                    aria-disabled={bike.status === "sold"}
                    className={bike.status === "sold"
                      ? "btn-secondary mt-3 flex w-full cursor-not-allowed items-center justify-center px-4 py-3 opacity-50"
                      : "btn-primary mt-3 flex w-full items-center justify-center px-4 py-3"}
                    onClick={(event) => {
                      if (bike.status === "sold") event.preventDefault();
                    }}
                  >
                    Inquire About This Bike
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </Card>
            ))}
            </div>
            )}
            <Dialog open={!!selectedBike} onOpenChange={(open) => { if (!open) setSelectedBike(null); }}>
              <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto bg-[#0a0a0a] border-zinc-800 p-0">
                {selectedBike ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedBike(null)}
                      aria-label="Close bike details"
                      className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white"
                    >
                      <X className="h-5 w-5" />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-6">
                      <div className="grid grid-cols-2 gap-2 p-4">
                        {(selectedBike.imageUrls?.length ? selectedBike.imageUrls : [selectedBike.imageUrl].filter(Boolean)).map((image, index) => (
                          <img key={image || index} src={image} alt={`${selectedBike.title} photo ${index + 1}`} className="aspect-[4/3] w-full rounded-lg object-cover" />
                        ))}
                      </div>
                      <div className="p-6">
                        <Badge className={selectedBike.status === "available" ? "mb-3 bg-[#22c55e] text-black" : "mb-3 bg-zinc-700 text-zinc-200"}>
                          {selectedBike.status === "available" ? "Available" : selectedBike.status === "reserved" ? "Reserved" : "Sold"}
                        </Badge>
                        <h2 className="text-2xl font-bold text-white">{selectedBike.title}</h2>
                        <p className="mt-2 text-2xl font-bold text-[#22c55e]">R{selectedBike.price.toLocaleString("en-ZA")}</p>
                        {selectedBike.description ? <p className="mt-4 text-zinc-400">{selectedBike.description}</p> : null}
                        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                          {[
                            ["Category", selectedBike.category],
                            ["Condition", selectedBike.condition],
                            ["Frame size", selectedBike.frameSize],
                            ["Wheel size", selectedBike.wheelSize],
                            ["Drivetrain", selectedBike.drivetrain],
                            ["Year", selectedBike.year?.toString()],
                          ].filter(([, value]) => value).map(([label, value]) => (
                            <div key={label} className="rounded-lg bg-white/5 p-3">
                              <dt className="text-zinc-500">{label}</dt>
                              <dd className="mt-1 text-white">{value}</dd>
                            </div>
                          ))}
                        </dl>
                        {selectedBike.status !== "sold" ? (
                          <Link
                            href={`/contact?service=${encodeURIComponent("Bike Purchase Inquiry")}&item=${encodeURIComponent(`${selectedBike.title} - R${selectedBike.price.toLocaleString("en-ZA")}`)}`}
                            className="btn-primary mt-6 flex w-full items-center justify-center px-4 py-3"
                          >
                            Inquire About This Bike
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        ) : (
                          <Button disabled className="mt-6 w-full">Sold</Button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : null}
              </DialogContent>
            </Dialog>
          </>
        )}
      </div>
    </div>
  );
}
