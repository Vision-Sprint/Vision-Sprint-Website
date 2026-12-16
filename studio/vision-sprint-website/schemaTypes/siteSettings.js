import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Website settings',
  type: 'document',
  fields: [
    defineField({name: 'siteName', title: 'Site name', type: 'string', initialValue: 'Vision Sprint', validation: (rule) => rule.required()}),
    defineField({name: 'tagline', title: 'Tagline', type: 'string'}),
    defineField({name: 'logo', title: 'Logo', type: 'image', options: {hotspot: true}, fields: [{name: 'alt', title: 'Alternative text', type: 'string'}]}),
    defineField({name: 'contactEmail', title: 'Contact email', type: 'string'}),
    defineField({name: 'contactPhone', title: 'Contact phone', type: 'string'}),
    defineField({name: 'socialLinks', title: 'Social links', type: 'array', of: [{type: 'object', fields: [{name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required()}, {name: 'url', title: 'URL', type: 'url', validation: (rule) => rule.required()}], preview: {select: {title: 'label', subtitle: 'url'}}}]}),
    defineField({name: 'defaultSeoTitle', title: 'Default SEO title', type: 'string', validation: (rule) => rule.max(60)}),
    defineField({name: 'defaultSeoDescription', title: 'Default SEO description', type: 'text', rows: 2, validation: (rule) => rule.max(160)}),
  ],
})
