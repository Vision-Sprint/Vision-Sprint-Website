import {defineField, defineType} from 'sanity'

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog post',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'publishing', title: 'Publishing'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', group: 'content', validation: (rule) => rule.required().max(120)}),
    defineField({name: 'slug', title: 'URL slug', type: 'slug', group: 'content', options: {source: 'title', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3, group: 'content', validation: (rule) => rule.max(240)}),
    defineField({name: 'coverImage', title: 'Cover image', type: 'image', group: 'content', options: {hotspot: true}, fields: [{name: 'alt', title: 'Alternative text', type: 'string', validation: (rule) => rule.required()}]}),
    defineField({name: 'body', title: 'Article body', type: 'array', group: 'content', of: [
      {type: 'block', styles: [{title: 'Normal', value: 'normal'}, {title: 'Heading 2', value: 'h2'}, {title: 'Heading 3', value: 'h3'}, {title: 'Quote', value: 'blockquote'}], marks: {decorators: [{title: 'Strong', value: 'strong'}, {title: 'Emphasis', value: 'em'}, {title: 'Code', value: 'code'}], annotations: [{name: 'link', type: 'object', title: 'Link', fields: [{name: 'href', type: 'url', title: 'URL', validation: (rule) => rule.required()}]}]}},
      {type: 'image', options: {hotspot: true}, fields: [{name: 'alt', title: 'Alternative text', type: 'string', validation: (rule) => rule.required()}, {name: 'caption', title: 'Caption', type: 'string'}]},
    ], validation: (rule) => rule.required().min(1)}),
    defineField({name: 'author', title: 'Author', type: 'reference', to: [{type: 'author'}], group: 'publishing', validation: (rule) => rule.required()}),
    defineField({name: 'categories', title: 'Categories', type: 'array', group: 'publishing', of: [{type: 'reference', to: [{type: 'category'}]}]}),
    defineField({name: 'featured', title: 'Featured article', type: 'boolean', group: 'publishing', initialValue: false, description: 'Highlight this article above the latest insights on the blog page.'}),
    defineField({name: 'tags', title: 'Tags', type: 'array', group: 'publishing', of: [{type: 'string'}], options: {layout: 'tags'}}),
    defineField({name: 'publishedAt', title: 'Publish date and time', type: 'datetime', group: 'publishing', initialValue: () => new Date().toISOString(), validation: (rule) => rule.required()}),
    defineField({name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo', validation: (rule) => rule.max(60)}),
    defineField({name: 'seoDescription', title: 'SEO description', type: 'text', rows: 2, group: 'seo', validation: (rule) => rule.max(160)}),
  ],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'coverImage'}},
  orderings: [{title: 'Publish date, newest first', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
})
