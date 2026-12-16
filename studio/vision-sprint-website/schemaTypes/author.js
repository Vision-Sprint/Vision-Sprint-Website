import {defineField, defineType} from 'sanity'

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'name', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({name: 'role', title: 'Role', type: 'string'}),
    defineField({name: 'bio', title: 'Short bio', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Profile image', type: 'image', options: {hotspot: true}, fields: [{name: 'alt', title: 'Alternative text', type: 'string'}]}),
    defineField({name: 'socialUrl', title: 'Social/profile URL', type: 'url'}),
  ],
  preview: {select: {title: 'name', subtitle: 'role', media: 'image'}},
})
