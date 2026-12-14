import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

export interface SanityBikeListing {
  _id: string;
  title: string;
  price: number;
  category: string;
  description?: string;
  year?: number;
  featured: boolean;
  sold: boolean;
  image?: unknown;
  imageUrl?: string;
}

export async function getBikeListings(): Promise<SanityBikeListing[]> {
  const listings = await client.fetch<Array<SanityBikeListing & { image?: unknown }>>(`
    *[_type == "bikeListing" && sold != true] | order(featured desc, _createdAt desc) {
      _id,
      title,
      price,
      category,
      description,
      year,
      featured,
      sold,
      image
    }
  `);

  return listings.map((listing) => ({
    ...listing,
    imageUrl: listing.image
      ? urlFor(listing.image).width(800).height(600).fit("crop").url()
      : undefined,
  }));
}
