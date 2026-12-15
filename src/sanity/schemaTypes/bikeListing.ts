const bikeSchema = {
  name: 'bike',
  title: 'Bike',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Bike title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'price',
      title: 'Price (ZAR)',
      type: 'number',
      validation: (Rule: any) => Rule.required().min(0),
    },
    {
      name: 'images',
      title: 'Photos',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      validation: (Rule: any) => Rule.required().min(1),
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Available', value: 'available' },
          { title: 'Reserved', value: 'reserved' },
          { title: 'Sold', value: 'sold' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: (Rule: any) => Rule.required(),
    },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'condition', title: 'Condition', type: 'string' },
    { name: 'frameSize', title: 'Frame size', type: 'string' },
    { name: 'wheelSize', title: 'Wheel size', type: 'string' },
    { name: 'drivetrain', title: 'Drivetrain', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
  ],
  preview: {
    select: {
      title: 'title',
      price: 'price',
      status: 'status',
      media: 'images.0',
    },
    prepare(selection: { title?: string; price?: number; status?: string; media?: any }) {
      const statusLabel = selection.status === 'sold'
        ? 'Sold'
        : selection.status === 'reserved'
          ? 'Reserved'
          : 'Available';
      const price = typeof selection.price === 'number'
        ? `R${selection.price.toLocaleString('en-ZA')}`
        : 'Price not set';
      return {
        title: selection.title || 'Untitled bike',
        subtitle: `${price} - ${statusLabel}`,
        media: selection.media,
      };
    },
  },
}

export default bikeSchema;
