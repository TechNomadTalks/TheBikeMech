import { type SchemaTypeDefinition } from 'sanity'
import service from './service'
import galleryImage from './galleryImage'
import event from './event'
import siteSettings from './siteSettings'
import bikeListing from './bikeListing'
import faq from './faq'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [service, galleryImage, event, siteSettings, bikeListing, faq],
}
