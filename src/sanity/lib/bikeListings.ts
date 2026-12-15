import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

export interface SanityBikeListing {
  _id: string;
  title: string;
  price: number;
  category?: string;
  condition?: string;
  frameSize?: string;
  wheelSize?: string;
  drivetrain?: string;
  description?: string;
  year?: number;
  featured?: boolean;
  status: "available" | "reserved" | "sold";
  sold?: boolean;
  images?: unknown[];
  image?: unknown;
  imageUrl?: string;
  imageUrls?: string[];
}

export async function getBikeListings(): Promise<SanityBikeListing[]> {
  const listings = await client.fetch<Array<SanityBikeListing & { images?: unknown[]; image?: unknown }>>(`
    *[_type in ["bike", "bikeListing"]] | order(_createdAt desc) {
      _id,
      title,
      price,
      category,
      condition,
      frameSize,
      wheelSize,
      drivetrain,
      description,
      year,
      featured,
      status,
      sold,
      images,
      image
    }
  `);

  return listings
    .filter((listing) => listing.title && typeof listing.price === "number")
    .map((listing) => {
      const sourceImages = listing.images?.length ? listing.images : (listing.image ? [listing.image] : []);
      const imageUrls = sourceImages.map((image) =>
        urlFor(image).width(1200).height(900).fit("crop").url(),
      );
      return {
        ...listing,
        status: listing.status || (listing.sold ? "sold" : "available"),
        imageUrls,
        imageUrl: imageUrls[0],
      };
    });
}
