import { client } from "@/sanity/lib/client";

export interface SanityFaqCategory {
  _id: string;
  category: string;
  questions: Array<{ question: string; answer: string }>;
}

export async function getFaqCategories(): Promise<SanityFaqCategory[]> {
  return client.fetch(`
    *[_type == "faq"] | order(_createdAt asc) {
      _id,
      category,
      questions
    }
  `);
}
