const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'bikesServiced',
      title: 'Bikes Serviced',
      type: 'number',
      description: 'Total number of bikes serviced (displayed as X+)',
    },
    {
      name: 'yearsExperience',
      title: 'Years of Experience',
      type: 'number',
      description: 'Years of experience (displayed as X+)',
    },
    {
      name: 'customerSatisfaction',
      title: 'Customer Satisfaction %',
      type: 'number',
      description: 'Customer satisfaction percentage',
    },
    {
      name: 'emergencyResponse',
      title: 'Emergency Response (hours)',
      type: 'number',
      description: 'Emergency response time in hours',
    },
    {
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
      initialValue: 'https://instagram.com/thebikemech',
      description: 'Link to The BikeMech Instagram profile',
    },
    {
      name: 'bikehubUrl',
      title: 'BikeHub URL',
      type: 'url',
      initialValue: 'https://bikehub.co.za',
      description: 'Link to bikehub.co.za store',
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Settings',
      }
    },
  },
}

export default siteSettings;
