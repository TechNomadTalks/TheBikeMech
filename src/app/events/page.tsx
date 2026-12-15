"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, RefreshCw, Route, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getEvents, type SanityEvent } from "@/sanity/lib/events";

function formatDate(value: string, withTime = false) {
  return new Date(value).toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}

export default function EventsPage() {
  const [events, setEvents] = useState<SanityEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    getEvents()
      .then((items) => {
        if (active) setEvents(items);
      })
      .catch((queryError) => {
        console.error("Failed to fetch events:", queryError);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [reloadKey]);

  const now = Date.now();
  const upcoming = events
    .filter((event) => new Date(event.endDate || event.date).getTime() >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const past = events
    .filter((event) => new Date(event.endDate || event.date).getTime() < now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const retry = () => {
    setError(false);
    setLoading(true);
    setReloadKey((key) => key + 1);
  };

  const renderEventCard = (event: SanityEvent, upcomingCard: boolean) => {
    const item = `${event.title} - ${formatDate(event.date, true)}`;
    const registerable = upcomingCard && event.status === "upcoming";
    return (
      <Card key={event._id} className="glass-card glass-card-hover overflow-hidden">
        {event.coverImageUrl ? (
          <img src={event.coverImageUrl} alt={event.title} className="aspect-video w-full object-cover" />
        ) : (
          <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-[#22c55e]/10 to-[#06b6d4]/10">
            <CalendarDays className="h-10 w-10 text-zinc-600" />
          </div>
        )}
        <div className="p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {event.category ? <Badge variant="outline" className="border-zinc-700 text-zinc-300">{event.category}</Badge> : null}
            {event.status && event.status !== "upcoming" ? (
              <Badge className={event.status === "cancelled" ? "bg-red-500/20 text-red-300" : "bg-amber-500/20 text-amber-300"}>
                {event.status === "cancelled" ? "Cancelled" : "Full"}
              </Badge>
            ) : null}
          </div>
          <h2 className="text-xl font-semibold text-white">{event.title}</h2>
          <div className="mt-3 space-y-2 text-sm text-zinc-400">
            <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#22c55e]" />{formatDate(event.date, true)}{event.endDate ? ` - ${formatDate(event.endDate, true)}` : ""}</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#22c55e]" />{event.location}</p>
            {(event.distanceOrDifficulty || event.distance) ? (
              <p className="flex items-center gap-2"><Route className="h-4 w-4 text-[#22c55e]" />{event.distanceOrDifficulty || event.distance}</p>
            ) : null}
            {event.maxSpots ? (
              <p className="flex items-center gap-2"><Users className="h-4 w-4 text-[#22c55e]" />Maximum {event.maxSpots} spots</p>
            ) : null}
          </div>
          {event.description ? <p className="mt-4 text-sm text-zinc-400">{event.description}</p> : null}
          {registerable ? (
            <Link
              href={`/contact?service=${encodeURIComponent("Event Registration")}&item=${encodeURIComponent(item)}`}
              className="btn-primary mt-5 flex w-full items-center justify-center px-4 py-3"
            >
              RSVP / Register
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          ) : upcomingCard ? (
            <Button disabled className="mt-5 w-full">
              {event.status === "cancelled" ? "Cancelled" : "Full"}
            </Button>
          ) : null}
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen py-12 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <Badge className="mb-4 border-[#22c55e]/30 bg-[#22c55e]/20 px-4 py-1 text-[#22c55e]">Rides & Workshops</Badge>
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Cycling <span className="gradient-text">Events</span></h1>
          <p className="mx-auto max-w-2xl text-zinc-400">Find group rides, maintenance workshops and local cycling events on the South Coast.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map((item) => <Card key={item} className="glass-card overflow-hidden"><div className="aspect-video bg-white/5" /><div className="p-5"><div className="h-5 w-2/3 rounded bg-white/10" /><div className="mt-4 h-16 rounded bg-white/5" /></div></Card>)}</div>
        ) : error ? (
          <div role="alert" className="glass-card p-8 text-center">
            <h2 className="text-xl font-semibold text-white">Events could not be loaded</h2>
            <p className="mb-5 mt-2 text-zinc-400">Check your connection, then try again.</p>
            <Button className="btn-primary" onClick={retry}><RefreshCw className="mr-2 h-4 w-4" />Retry</Button>
          </div>
        ) : (
          <div className="space-y-12">
            <section>
              <h2 className="mb-6 text-2xl font-bold text-white">Upcoming Events</h2>
              {upcoming.length ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{upcoming.map((event) => renderEventCard(event, true))}</div>
              ) : (
                <div className="glass-card p-8 text-center">
                  <CalendarDays className="mx-auto mb-4 h-10 w-10 text-zinc-500" />
                  <h3 className="text-xl font-semibold text-white">No upcoming events scheduled yet</h3>
                  <p className="mt-2 text-zinc-400">Check back soon for new rides and workshop clinics.</p>
                </div>
              )}
            </section>
            {past.length ? (
              <section>
                <h2 className="mb-6 text-2xl font-bold text-white">Past Events</h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{past.map((event) => renderEventCard(event, false))}</div>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
