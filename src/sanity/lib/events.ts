import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

export interface SanityEvent {
  _id: string;
  title: string;
  name?: string;
  date: string;
  endDate?: string;
  location: string;
  category?: string;
  type?: "race" | "ride" | "event";
  distanceOrDifficulty?: string;
  distance?: string;
  maxSpots?: number;
  description?: string;
  website?: string;
  entryFee?: string;
  categories?: string[];
  image?: any;
  coverImage?: any;
  coverImageUrl?: string;
  status: "upcoming" | "full" | "cancelled";
  active?: boolean;
}

export async function getEvents(): Promise<SanityEvent[]> {
  try {
    const events = await client.fetch<Array<SanityEvent>>(`
      *[_type == "event" && (active != false)] | order(date asc) {
        _id,
        title,
        name,
        date,
        endDate,
        location,
        category,
        type,
        description,
        website,
        entryFee,
        distance,
        categories,
        distanceOrDifficulty,
        maxSpots,
        coverImage,
        image,
        status,
        active
      }
    `);
    return events.map((event) => ({
      ...event,
      title: event.title || event.name || "Untitled event",
      status: event.status || (event.active === false ? "cancelled" : "upcoming"),
      location: event.location || "Location to be confirmed",
      coverImageUrl: event.coverImage
        ? urlFor(event.coverImage).width(1200).height(675).fit("crop").url()
        : event.image
          ? urlFor(event.image).width(1200).height(675).fit("crop").url()
          : undefined,
    }));
  } catch (error) {
    console.error('Failed to fetch events:', error);
    return [];
  }
}
