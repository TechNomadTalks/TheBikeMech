import { type SchemaTypeDefinition } from 'sanity'
import service from './service'
import galleryImage from './galleryImage'
import event from './event'
import siteSettings from './siteSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [service, galleryImage, event, siteSettings],
}
