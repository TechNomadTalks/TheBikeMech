import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

export interface SanityAboutContent {
  title?: string;
  intro?: string;
  storyTitle?: string;
  story?: string[];
  missionTitle?: string;
  mission?: string;
  imageUrl?: string;
}

export async function getAboutContent(): Promise<SanityAboutContent | null> {
  const content = await client.fetch<SanityAboutContent & { image?: unknown }>(`
    *[_type == "aboutContent"][0] {
      title,
      intro,
      storyTitle,
      story,
      missionTitle,
      mission,
      image
    }
  `);
  if (!content) return null;
  return {
    ...content,
    imageUrl: content.image ? urlFor(content.image).width(1200).height(675).fit("crop").url() : undefined,
  };
}
