const eventSchema = {
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Event title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'date',
      title: 'Start date and time',
      type: 'datetime',
      validation: (Rule: any) => Rule.required(),
    },
    { name: 'endDate', title: 'End date and time', type: 'datetime' },
    {
      name: 'location',
      title: 'Location or meeting point',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Group Ride', value: 'Group Ride' },
          { title: 'Workshop Clinic', value: 'Workshop Clinic' },
          { title: 'Race/Community Event', value: 'Race/Community Event' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    { name: 'distanceOrDifficulty', title: 'Distance or difficulty', type: 'string' },
    { name: 'maxSpots', title: 'Maximum spots', type: 'number', validation: (Rule: any) => Rule.min(1).integer() },
    {
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    { name: 'description', title: 'Description', type: 'text' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Upcoming', value: 'upcoming' },
          { title: 'Full', value: 'full' },
          { title: 'Cancelled', value: 'cancelled' },
        ],
        layout: 'radio',
      },
      initialValue: 'upcoming',
      validation: (Rule: any) => Rule.required(),
    },
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      status: 'status',
      media: 'coverImage',
    },
    prepare(selection: { title?: string; date?: string; status?: string; media?: any }) {
      const date = selection.date
        ? new Date(selection.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })
        : 'Date not set';
      const status = selection.status
        ? selection.status.charAt(0).toUpperCase() + selection.status.slice(1)
        : 'Upcoming';
      return {
        title: selection.title || 'Untitled event',
        subtitle: `${date} - ${status}`,
        media: selection.media,
      };
    },
  },
}

export default eventSchema;
