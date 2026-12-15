// Insight categories. The Studio has a matching list in
// studio/schemaTypes/categories.ts: add a category in BOTH places, same
// `value`. Never rename an existing `value`, because published posts store it.
// Starting list, awaiting the client's confirmation (see PLACEHOLDERS.md).

export const insightCategories = [
  { title: 'UK GDPR', value: 'uk-gdpr' },
  { title: 'Fintech', value: 'fintech' },
  { title: 'Healthtech', value: 'healthtech' },
  { title: 'Data breaches', value: 'data-breaches' },
  { title: 'Training', value: 'training' },
];

export const categoryTitle = (value) =>
  insightCategories.find((category) => category.value === value)?.title;
