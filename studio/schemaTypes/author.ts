import { defineField, defineType } from 'sanity';

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'Shown next to the name, e.g. "Founder and Data Protection Consultant".',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      description: 'A clear head-and-shoulders photo. Shown small and round at the end of each post.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'bio',
      title: 'Short bio',
      type: 'text',
      rows: 3,
      description: 'Two or three sentences shown at the end of each post by this author.',
      validation: (rule) => rule.max(320),
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'photo' },
  },
});
