export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || '2026-02-25'

const configuredDataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim()
const configuredProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim()

export const dataset = configuredDataset || 'production'

export const projectId = configuredProjectId || 'md3a5vqk'

export const isConfigured = !!(configuredProjectId && configuredDataset)
