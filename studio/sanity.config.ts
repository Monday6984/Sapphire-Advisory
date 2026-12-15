import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { SANITY_DATASET, SANITY_PROJECT_ID } from '../src/data/sanity.js';
import { schemaTypes } from './schemaTypes';

/**
 * The editor, served by the website at /studio (see src/pages/Studio.jsx).
 * It is built with the site on Vercel, so there is nothing to deploy
 * separately. Editors sign in with their Sanity account.
 */
export default defineConfig({
  name: 'sapphire-advisory',
  title: 'Sapphire Advisory',
  basePath: '/studio',
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Insights')
              .schemaType('post')
              .child(
                S.documentTypeList('post')
                  .title('Insights')
                  .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
              ),
            S.listItem()
              .title('Authors')
              .schemaType('author')
              .child(S.documentTypeList('author').title('Authors')),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
