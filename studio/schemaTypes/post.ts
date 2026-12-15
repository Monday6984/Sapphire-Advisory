import { defineArrayMember, defineField, defineType } from 'sanity';
import { CharCountInput } from '../components/CharCountInput';
import { categories } from './categories';

/** Alt text is required wherever an image is used. */
const altField = defineField({
  name: 'alt',
  title: 'Image description (alt text)',
  type: 'string',
  description:
    'Describe what the photo shows for people who cannot see it, e.g. "Two colleagues reviewing a contract at a desk".',
  validation: (rule) => rule.required().error('Add a short description of the image.'),
});

export const post = defineType({
  name: 'post',
  title: 'Insight',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO & sharing' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      description: 'Use sentence case, e.g. "What to do in the first 72 hours after a data breach".',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      group: 'content',
      description: 'The end of the post’s address: /insights/your-slug. Click "Generate" to make it from the title. Avoid changing it after publishing, because old links will stop working.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) =>
        rule.required().custom((slug) =>
          !slug?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : 'Use only lowercase letters, numbers and single hyphens.',
        ),
    }),
    defineField({
      name: 'excerpt',
      title: 'Summary',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'One or two sentences. Shown under the title, on cards, and in Google if the SEO description is empty.',
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured image',
      type: 'image',
      group: 'content',
      description: 'Shown at the top of the post and on cards. Use a landscape photo at least 1600px wide. Click the crop icon to set the focus point.',
      options: { hotspot: true },
      fields: [altField],
      validation: (rule) => rule.required().error('Every post needs a featured image.'),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Paragraph', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet list', value: 'bullet' },
            { title: 'Numbered list', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Address',
                    type: 'url',
                    description: 'A full web address (https://…), an email (mailto:…), or a page on this site (/services).',
                    validation: (rule) =>
                      rule.required().uri({ scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true }),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          title: 'Image',
          options: { hotspot: true },
          fields: [altField, defineField({ name: 'caption', title: 'Caption', type: 'string' })],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'content',
      options: { list: categories, layout: 'dropdown' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      group: 'content',
      to: [{ type: 'author' }],
      description: 'Optional. Add authors under "Authors" in the left-hand menu.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publish date',
      type: 'datetime',
      group: 'content',
      description: 'Posts appear on the website from this date and time. Pick a future date to schedule a post (it still needs to be published).',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seoTitle',
      title: 'Meta title',
      type: 'string',
      group: 'seo',
      description: 'The blue headline in Google results and the title when shared. Optional: if empty, the post title is used. Aim for 50–60 characters.',
      components: { input: (props) => CharCountInput({ ...props, ideal: [30, 60] }) },
      validation: (rule) => rule.max(70).warning('Over 60 characters is usually cut off in search results.'),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Meta description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'The short text under the headline in Google results and when shared. Optional: if empty, the summary is used. Aim for 120–160 characters.',
      components: { input: (props) => CharCountInput({ ...props, ideal: [120, 160] }) },
      validation: (rule) => rule.max(200).warning('Over 160 characters is usually cut off in search results.'),
    }),
    defineField({
      name: 'socialImage',
      title: 'Sharing image',
      type: 'image',
      group: 'seo',
      description: 'Optional. The picture shown when the post is shared on LinkedIn, WhatsApp and similar. If empty, the featured image is used. Cropped to 1200 × 630.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from Google',
      type: 'boolean',
      group: 'seo',
      description: 'Turn on to keep this post out of search results. It stays on the website and can still be shared.',
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: 'Publish date, newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', media: 'featuredImage', category: 'category', date: 'publishedAt', noIndex: 'noIndex' },
    prepare({ title, media, category, date, noIndex }) {
      const label = categories.find((c) => c.value === category)?.title ?? 'No category';
      const when = date ? new Date(date) : null;
      const dateText = when ? when.toLocaleDateString('en-GB') : 'No date';
      const scheduled = when && when.getTime() > Date.now() ? ' · Scheduled' : '';
      const hidden = noIndex ? ' · Hidden from Google' : '';
      return { title, media, subtitle: `${label} · ${dateText}${scheduled}${hidden}` };
    },
  },
});
