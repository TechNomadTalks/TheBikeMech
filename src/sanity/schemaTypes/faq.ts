const faqSchema = {
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    { name: 'category', title: 'Category', type: 'string', validation: (Rule: any) => Rule.required() },
    {
      name: 'questions',
      title: 'Questions',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'question', title: 'Question', type: 'string', validation: (Rule: any) => Rule.required() },
          { name: 'answer', title: 'Answer', type: 'text', validation: (Rule: any) => Rule.required() },
        ],
        preview: { select: { title: 'question' } },
      }],
      validation: (Rule: any) => Rule.required().min(1),
    },
  ],
  preview: { select: { title: 'category' } },
}

export default faqSchema;
