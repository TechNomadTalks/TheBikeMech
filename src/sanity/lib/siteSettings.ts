import { client } from './client'

export interface SanitySiteSettings {
  _id: string
  bikesServiced: number
  yearsExperience: number
  customerSatisfaction: number
  emergencyResponse: number
  instagramUrl: string
  bikehubUrl: string
}

export async function getSiteSettings(): Promise<SanitySiteSettings | null> {
  try {
    const settings = await client.fetch(
      `*[_type == "siteSettings"][0]{
        _id,
        bikesServiced,
        yearsExperience,
        customerSatisfaction,
        emergencyResponse,
        instagramUrl,
        bikehubUrl
      }`
    )
    return settings || null
  } catch (error) {
    console.error('Failed to fetch site settings:', error)
    return null
  }
}
