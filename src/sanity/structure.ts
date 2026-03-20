import type {StructureResolver} from 'sanity/structure'

const templateInitialValues: Record<string, Record<string, string>> = {
  sani2c_adventure: {
    _type: 'event',
    name: 'Sani2C Adventure',
    type: 'race',
    distance: '270km',
    entryFee: 'R2,200 - R2,800',
    location: 'Drakensberg to Coast',
    description: '3-day mountain bike race from the Drakensberg to the Coast.',
  },
  sani2c_og: {
    _type: 'event',
    name: 'Sani2C OG',
    type: 'race',
    distance: '270km',
    entryFee: 'R2,200 - R2,800',
    location: 'Drakensberg to Coast',
    description: '3-day mountain bike race from the Drakensberg to the Coast.',
  },
  bergbush_2day: {
    _type: 'event',
    name: 'Berg&Bush 2 Day',
    type: 'race',
    distance: '120km',
    entryFee: 'R1,800 - R2,200',
    location: 'Drakensberg',
    description: '2-day mountain bike race in the Drakensberg.',
  },
  bergbush_descent: {
    _type: 'event',
    name: 'Berg&Bush Descent',
    type: 'race',
    distance: '240km',
    entryFee: 'R2,400 - R3,000',
    location: 'Drakensberg',
    description: '3-day mountain bike adventure in the Drakensberg.',
  },
  go2sea: {
    _type: 'event',
    name: 'Go2Sea',
    type: 'race',
    distance: '350km',
    entryFee: 'R3,500 - R4,500',
    location: 'Drakensberg to Sea',
    description: 'Multi-day mountain bike race from the Drakensberg to the Sea.',
  },
  go2berg: {
    _type: 'event',
    name: 'Go2Berg',
    type: 'race',
    distance: '180km',
    entryFee: 'R1,800 - R2,200',
    location: 'Drakensberg',
    description: '3-day mountain bike race in the Drakensberg.',
  },
  bergbush: {
    _type: 'event',
    name: 'Berg n Bush',
    type: 'event',
    distance: '240km',
    entryFee: 'R2,400 - R3,000',
    location: 'Drakensberg',
    description: '4-day mountain bike adventure in the Drakensberg.',
  },
  coastalkrash: {
    _type: 'event',
    name: 'Coastal Krash',
    type: 'ride',
    distance: '35km/55km',
    entryFee: 'R200',
    location: 'South Coast',
    description: 'Single day ride on the South Coast.',
  },
  sanibrews: {
    _type: 'event',
    name: 'Sani Brews Ride',
    type: 'ride',
    distance: '25km',
    entryFee: 'R150',
    location: 'Sanihawk',
    description: 'Social ride ending at a brewery.',
  },
  winterride: {
    _type: 'event',
    name: 'Winter Ride Series',
    type: 'ride',
    distance: '20-40km',
    entryFee: 'Free',
    location: 'Various locations',
    description: 'Weekly group rides during winter.',
  },
  kznxcm: {
    _type: 'event',
    name: 'KZN XCM Championships',
    type: 'race',
    distance: '80km',
    entryFee: 'R400',
    location: 'South Coast',
    description: 'KZN XCM Championships - marathon race.',
  },
  summersolstice: {
    _type: 'event',
    name: 'Summer Solstice Ride',
    type: 'ride',
    distance: '15km',
    entryFee: 'R100',
    location: 'Umtentweni',
    description: 'Evening ride to celebrate the summer solstice.',
  },
}

export const structure: StructureResolver = (S) => {
  const createWithTemplate = (templateKey: string) => {
    const template = templateInitialValues[templateKey]
    return S.editor()
      .id(`new-${templateKey}`)
      .schemaType('event')
      .documentId(`new-${templateKey}`)
      .initialObjectTemplate(template)
      .views([S.view.form()])
  }

    return S.list()
    .title('Content')
    .items([
      S.divider(),
      S.documentTypeListItem('siteSettings').title('⚙️ Site Settings'),
      S.divider(),
      S.listItem({
        id: 'quick-create-events',
        title: '⚡ Quick Create Event',
        child: () =>
          S.list()
            .title('Select Template')
            .items([
              S.listItem({
                id: 'sani2c_adventure',
                title: '+ Sani2C Adventure (6-8 May 2026)',
                schemaType: 'event',
                child: () => createWithTemplate('sani2c_adventure'),
              }),
              S.listItem({
                id: 'sani2c_og',
                title: '+ Sani2C OG (7-9 May 2026)',
                schemaType: 'event',
                child: () => createWithTemplate('sani2c_og'),
              }),
              S.listItem({
                id: 'bergbush_2day',
                title: '+ Berg&Bush 2 Day (30-31 May 2026)',
                schemaType: 'event',
                child: () => createWithTemplate('bergbush_2day'),
              }),
              S.listItem({
                id: 'bergbush_descent',
                title: '+ Berg&Bush Descent (5-7 June 2026)',
                schemaType: 'event',
                child: () => createWithTemplate('bergbush_descent'),
              }),
              S.listItem({
                id: 'go2sea',
                title: '+ Go2Sea (10-17 September 2026)',
                schemaType: 'event',
                child: () => createWithTemplate('go2sea'),
              }),
              S.listItem({
                id: 'go2berg',
                title: '+ Go2Berg (3-day race, 180km)',
                schemaType: 'event',
                child: () => createWithTemplate('go2berg'),
              }),
              S.listItem({
                id: 'bergbush',
                title: '+ Berg n Bush (4-day adventure, 240km)',
                schemaType: 'event',
                child: () => createWithTemplate('bergbush'),
              }),
              S.listItem({
                id: 'coastalkrash',
                title: '+ Coastal Krash (Single day, 35-55km)',
                schemaType: 'event',
                child: () => createWithTemplate('coastalkrash'),
              }),
              S.listItem({
                id: 'sanibrews',
                title: '+ Sani Brews Ride (Social, 25km)',
                schemaType: 'event',
                child: () => createWithTemplate('sanibrews'),
              }),
              S.listItem({
                id: 'winterride',
                title: '+ Winter Ride Series (Weekly, 20-40km)',
                schemaType: 'event',
                child: () => createWithTemplate('winterride'),
              }),
              S.listItem({
                id: 'kznxcm',
                title: '+ KZN XCM Championships (Race, 80km)',
                schemaType: 'event',
                child: () => createWithTemplate('kznxcm'),
              }),
              S.listItem({
                id: 'summersolstice',
                title: '+ Summer Solstice Ride (Evening, 15km)',
                schemaType: 'event',
                child: () => createWithTemplate('summersolstice'),
              }),
            ]),
      }),
      S.divider(),
      S.documentTypeListItem('event').title('Events'),
      ...S.documentTypeListItems().filter((item: any) => item.getId() !== 'event'),
    ])
}
