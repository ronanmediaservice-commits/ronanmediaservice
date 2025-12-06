import { type SchemaTypeDefinition } from 'sanity'
import { service } from './service'
import { project } from './project'
import { faq } from './faq'


import { contact } from './contact'

import siteSettings from './siteSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [service, project, faq, contact, siteSettings],
}
