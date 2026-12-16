import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Vision Sprint Website',

  projectId: '0839qgrf',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) => S.list().title('Vision Sprint content').items([
        S.listItem().title('Blog').child(S.list().title('Blog').items([
          S.documentTypeListItem('blogPost').title('Blog posts'),
          S.documentTypeListItem('author').title('Authors'),
          S.documentTypeListItem('category').title('Categories'),
        ])),
        S.listItem().title('Website content').child(S.list().title('Website content').items([
          S.documentTypeListItem('sitePage').title('Pages'),
          S.documentTypeListItem('siteSettings').title('Website settings'),
        ])),
      ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
