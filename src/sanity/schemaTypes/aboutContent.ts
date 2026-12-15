const aboutContentSchema = {
  name: 'aboutContent',
  title: 'About Page Content',
  type: 'document',
  fields: [
    { name: 'title', title: 'Page title', type: 'string' },
    { name: 'intro', title: 'Introduction', type: 'text' },
    { name: 'storyTitle', title: 'Story heading', type: 'string' },
    { name: 'story', title: 'Story paragraphs', type: 'array', of: [{ type: 'text' }] },
    { name: 'missionTitle', title: 'Mission heading', type: 'string' },
    { name: 'mission', title: 'Mission statement', type: 'text' },
    { name: 'image', title: 'Workshop image', type: 'image', options: { hotspot: true } },
  ],
  preview: {
    prepare() {
      return { title: 'About Page Content' };
    },
  },
}

export default aboutContentSchema;
