import {defineField, defineType} from 'sanity'

export const sitePage = defineType({
  name: 'sitePage',
  title: 'Website page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Page title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'URL slug', type: 'slug', options: {source: 'title', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({name: 'pageType', title: 'Page type', type: 'string', options: {list: [{title: 'Landing page', value: 'landing'}, {title: 'Service page', value: 'service'}, {title: 'About page', value: 'about'}, {title: 'Contact page', value: 'contact'}, {title: 'Other', value: 'other'}]}}),
    defineField({name: 'summary', title: 'Page summary', type: 'text', rows: 3}),
    defineField({name: 'sections', title: 'Page content', description: 'Flexible rich-text content for pages. Frontend components can be mapped to structured blocks as the site migrates to CMS.', type: 'array', of: [{type: 'block'}, {type: 'image', options: {hotspot: true}, fields: [{name: 'alt', title: 'Alternative text', type: 'string'}]}]}),
    defineField({name: 'seoTitle', title: 'SEO title', type: 'string', validation: (rule) => rule.max(60)}),
    defineField({name: 'seoDescription', title: 'SEO description', type: 'text', rows: 2, validation: (rule) => rule.max(160)}),
  ],
  preview: {select: {title: 'title', subtitle: 'slug.current'}},
})
