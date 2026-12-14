const bikeListing = {
  name: 'bikeListing',
  title: 'Bike Listing',
  type: 'document',
  fields: [
    { name: 'title', title: 'Bike title', type: 'string' },
    { name: 'price', title: 'Price (ZAR)', type: 'number' },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'year', title: 'Year', type: 'number' },
    { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false },
    { name: 'sold', title: 'Sold', type: 'boolean', initialValue: false },
    { name: 'image', title: 'Bike image', type: 'image', options: { hotspot: true } },
  ],
  preview: {
    select: { title: 'title', subtitle: 'price', media: 'image' },
  },
}

export default bikeListing;
