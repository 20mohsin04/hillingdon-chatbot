// Knowledge base sourced from hillingdon.gov.uk — realistic mock data for hackathon demo
const councilData = {
  categories: [
    {
      id: 'council-tax',
      name: 'Council Tax',
      icon: '💷',
      keywords: ['council tax', 'tax', 'payment', 'band', 'discount', 'exemption', 'bill', 'pay council tax', 'direct debit', 'instalment'],
      faqs: [
        {
          q: 'How do I pay my council tax?',
          a: 'You can pay your council tax online via My Account at hillingdon.gov.uk/myaccount, by Direct Debit, telephone banking, at any Post Office, or by bank transfer. Direct Debit is the easiest and most reliable way to pay.',
          url: 'https://pre.hillingdon.gov.uk/council-tax'
        },
        {
          q: 'What council tax band am I in?',
          a: 'Your council tax band is set by the Valuation Office Agency (VOA) based on the value of your property on 1 April 1991. You can check your band on the GOV.UK website or on your council tax bill. If you think your band is wrong, you can challenge it with the VOA.',
          url: 'https://pre.hillingdon.gov.uk/council-tax'
        },
        {
          q: 'Can I get a council tax discount?',
          a: 'You may be entitled to a discount if: you live alone (25% discount), all residents are full-time students (100% exemption), you have a severe mental impairment, or the property is empty. You can also apply for Council Tax Reduction if you\'re on a low income.',
          url: 'https://pre.hillingdon.gov.uk/council-tax'
        },
        {
          q: 'How do I set up a Direct Debit for council tax?',
          a: 'You can set up a Direct Debit through your My Account portal at hillingdon.gov.uk/myaccount. You\'ll need your council tax account number and bank details. Payments can be spread over 10 or 12 monthly instalments.',
          url: 'https://pre.hillingdon.gov.uk/council-tax'
        },
        {
          q: 'I can\'t afford to pay my council tax. What should I do?',
          a: 'If you\'re struggling to pay, contact us as soon as possible on 01895 556600. You may be eligible for Council Tax Reduction, or we can discuss a payment arrangement. Don\'t ignore your bill — we can help find a solution.',
          url: 'https://pre.hillingdon.gov.uk/council-tax'
        }
      ]
    },
    {
      id: 'rubbish-recycling',
      name: 'Rubbish & Recycling',
      icon: '♻️',
      keywords: ['rubbish', 'recycling', 'bin', 'waste', 'collection', 'bulky', 'garden waste', 'food waste', 'refuse', 'skip', 'dump', 'tip', 'recycling centre'],
      faqs: [
        {
          q: 'When is my bin collection day?',
          a: 'You can check your bin collection day by entering your postcode on the Hillingdon website at hillingdon.gov.uk/rubbish-recycling. Collections are usually fortnightly for general waste and recycling, with weekly food waste collections.',
          url: 'https://pre.hillingdon.gov.uk/rubbish-recycling'
        },
        {
          q: 'What can I put in my recycling bin?',
          a: 'In your blue-lidded recycling bin you can put: paper, cardboard, plastic bottles, pots, tubs and trays, tin cans, glass bottles and jars, and cartons. Please rinse items and do NOT include plastic bags, polystyrene, nappies, or food waste.',
          url: 'https://pre.hillingdon.gov.uk/rubbish-recycling'
        },
        {
          q: 'How do I arrange a bulky waste collection?',
          a: 'You can book a bulky waste collection online through the Hillingdon website. Up to 5 items can be collected per booking. Alternatively, try our new Pop-up Waste Drop service — a free mobile waste collection that visits locations around the borough.',
          url: 'http://www.hillingdon.gov.uk/waste-drop'
        },
        {
          q: 'Where is the nearest recycling centre?',
          a: 'Hillingdon has a Household Recycling Centre located in West Drayton. It\'s open 7 days a week. You\'ll need to book a slot online before visiting. You can recycle a wide range of items including electricals, textiles, wood, metal, and garden waste.',
          url: 'https://pre.hillingdon.gov.uk/rubbish-recycling'
        },
        {
          q: 'How do I report a missed bin collection?',
          a: 'If your bin wasn\'t collected on the scheduled day, you can report it online through the Hillingdon website or call 01895 556000. Please report it within 2 working days of the missed collection. Make sure your bin was put out by 6:30am on collection day.',
          url: 'https://pre.hillingdon.gov.uk/report'
        },
        {
          q: 'How do I sign up for garden waste collection?',
          a: 'Garden waste collection is a paid subscription service. You can subscribe online through the Hillingdon website. The service runs fortnightly from March to November. A brown bin will be delivered once you\'ve signed up.',
          url: 'https://pre.hillingdon.gov.uk/rubbish-recycling'
        }
      ]
    },
    {
      id: 'housing',
      name: 'Housing',
      icon: '🏠',
      keywords: ['housing', 'rent', 'repair', 'tenant', 'homeless', 'council house', 'social housing', 'landlord', 'lease', 'accommodation', 'home'],
      faqs: [
        {
          q: 'How do I pay my council rent?',
          a: 'You can pay your rent online at hillingdon.gov.uk, by Direct Debit, by phone on 01895 556600, or at any Post Office. If you\'re having trouble paying, contact the revenues and charges team on 01895 277252.',
          url: 'https://pre.hillingdon.gov.uk/council-tenant-services/paying-council-rent'
        },
        {
          q: 'How do I report a repair?',
          a: 'You can request a repair online through the Hillingdon website at hillingdon.gov.uk/housing/repairs-maintenance. For emergencies outside office hours (e.g. burst pipes, no heating in winter), call the out-of-hours emergency line.',
          url: 'https://www.hillingdon.gov.uk/housing/repairs-maintenance'
        },
        {
          q: 'How do I apply for council housing?',
          a: 'To apply for social housing, you\'ll need to join the Housing Register. You can apply online through the Hillingdon website. Eligibility is based on your housing need and local connection. Priority is given based on a banding system.',
          url: 'https://pre.hillingdon.gov.uk/social-housing'
        },
        {
          q: 'I\'m homeless or at risk of homelessness. What should I do?',
          a: 'If you\'re homeless or facing homelessness, contact the Housing Options team immediately on 01895 556666. We have a duty to help you find accommodation. You can also visit the Civic Centre during office hours. In an emergency outside hours, call 01895 250111.',
          url: 'https://pre.hillingdon.gov.uk/housing-advice-support'
        },
        {
          q: 'What help is available with the cost of living?',
          a: 'Hillingdon Council offers several support schemes including Council Tax Reduction, Discretionary Housing Payments, food bank referrals, and energy advice. Visit hillingdon.gov.uk/support-cost-living for a full list of support available.',
          url: 'https://pre.hillingdon.gov.uk/support-cost-living'
        }
      ]
    },
    {
      id: 'benefits',
      name: 'Benefits',
      icon: '📋',
      keywords: ['benefits', 'housing benefit', 'universal credit', 'council tax reduction', 'support', 'financial help', 'money', 'income', 'claim'],
      faqs: [
        {
          q: 'How do I apply for Housing Benefit?',
          a: 'New claims for Housing Benefit are generally only available if you\'re of State Pension age. Working-age residents should claim Universal Credit via GOV.UK, which includes a housing element. If you\'re pension-age, apply through the Hillingdon website.',
          url: 'https://pre.hillingdon.gov.uk/benefits'
        },
        {
          q: 'How do I apply for Council Tax Reduction?',
          a: 'You can apply for Council Tax Reduction (also called Council Tax Support) through the Hillingdon website. This is a means-tested benefit that can reduce your council tax bill. You\'ll need details of your income, savings, and household.',
          url: 'https://pre.hillingdon.gov.uk/benefits'
        },
        {
          q: 'What financial support is available?',
          a: 'Hillingdon residents can access: Council Tax Reduction, Discretionary Housing Payments, free school meals, Hillingdon\'s cost of living support hub, food banks, and energy efficiency grants. Visit hillingdon.gov.uk/support-cost-living for more.',
          url: 'https://pre.hillingdon.gov.uk/benefits'
        }
      ]
    },
    {
      id: 'transport-parking',
      name: 'Transport & Parking',
      icon: '🚗',
      keywords: ['parking', 'permit', 'pcn', 'fine', 'road', 'pothole', 'transport', 'car park', 'bus', 'traffic', 'congestion', 'driving'],
      faqs: [
        {
          q: 'How do I apply for a parking permit?',
          a: 'You can apply for a resident parking permit online through the Hillingdon website. You\'ll need your vehicle registration, proof of address, and payment. Permits are available for different zones across the borough.',
          url: 'https://www.hillingdon.gov.uk/transport-roads-parking'
        },
        {
          q: 'How do I appeal a parking fine (PCN)?',
          a: 'You can challenge a Penalty Charge Notice (PCN) online or in writing within 28 days. If your challenge is rejected, you can make a formal representation, and ultimately appeal to the independent adjudicator.',
          url: 'https://www.hillingdon.gov.uk/transport-roads-parking'
        },
        {
          q: 'How do I report a pothole?',
          a: 'You can report a pothole or road defect online at hillingdon.gov.uk/report. You\'ll need to provide the location and a description. Emergency road defects (dangerous potholes) should be reported by calling 01895 556000.',
          url: 'https://pre.hillingdon.gov.uk/report'
        },
        {
          q: 'Where can I park in Hillingdon?',
          a: 'Hillingdon has car parks in Uxbridge, Hayes, Ruislip, and other town centres. Charges vary by location. Many car parks accept payment by phone or app. Check the Hillingdon website for maps, charges, and opening times.',
          url: 'https://www.hillingdon.gov.uk/parking'
        }
      ]
    },
    {
      id: 'births-deaths',
      name: 'Births, Deaths & Ceremonies',
      icon: '💍',
      keywords: ['birth', 'death', 'marriage', 'wedding', 'ceremony', 'register', 'certificate', 'civil partnership', 'funeral'],
      faqs: [
        {
          q: 'How do I register a birth?',
          a: 'You must register a birth within 42 days at the Register Office. You can book an appointment online at hillingdon.gov.uk. Both parents can attend. You\'ll receive a birth certificate at the appointment. The first certificate is free.',
          url: 'https://pre.hillingdon.gov.uk/births-deaths-ceremonies'
        },
        {
          q: 'How do I register a death?',
          a: 'A death should be registered within 5 days at the Register Office. Book an appointment online or call 01895 250577. You\'ll need the medical certificate of cause of death and the deceased\'s details. You\'ll receive documentation needed for the funeral.',
          url: 'https://pre.hillingdon.gov.uk/births-deaths-ceremonies'
        },
        {
          q: 'How do I give notice of marriage or civil partnership?',
          a: 'You and your partner must each give notice at your local register office at least 29 days before the ceremony. Book a notice appointment online. You\'ll need your passport, proof of address, and payment of the notice fee.',
          url: 'https://pre.hillingdon.gov.uk/births-deaths-ceremonies'
        }
      ]
    },
    {
      id: 'environment',
      name: 'Environment',
      icon: '🌳',
      keywords: ['environment', 'fly tipping', 'noise', 'pollution', 'tree', 'graffiti', 'antisocial', 'dog fouling', 'litter', 'pest', 'rats'],
      faqs: [
        {
          q: 'How do I report fly-tipping?',
          a: 'You can report fly-tipping online at hillingdon.gov.uk/report. Provide the location, description, and photos if possible. Fly-tipping is a criminal offence — if you witness it, note any vehicle details. Do not touch dumped waste as it may be hazardous.',
          url: 'https://pre.hillingdon.gov.uk/report'
        },
        {
          q: 'How do I make a noise complaint?',
          a: 'You can report noise nuisance online through the Hillingdon website. For persistent noise issues, the Environmental Health team can investigate and take enforcement action. For immediate noise disturbance at night, contact the out-of-hours noise team.',
          url: 'https://www.hillingdon.gov.uk/environment'
        },
        {
          q: 'How do I report a problem with a tree?',
          a: 'Report dangerous, damaged, or fallen trees online at hillingdon.gov.uk/report. Council-owned trees are inspected regularly. If a tree on private land is causing issues, contact the owner first. For trees with Tree Preservation Orders, contact the planning team.',
          url: 'https://www.hillingdon.gov.uk/environment'
        }
      ]
    },
    {
      id: 'education',
      name: 'Education & Schools',
      icon: '🎓',
      keywords: ['school', 'education', 'admission', 'nursery', 'childcare', 'SEND', 'special needs', 'learning', 'employment', 'jobs'],
      faqs: [
        {
          q: 'How do I apply for a school place?',
          a: 'Primary and secondary school applications are made through the Hillingdon website or via the eAdmissions portal. The deadline for secondary (Year 7) is 31 October, and for primary (Reception) is 15 January. Late applications may reduce your chances.',
          url: 'https://pre.hillingdon.gov.uk/education-learning-employment'
        },
        {
          q: 'What SEND support is available?',
          a: 'Hillingdon\'s SEND Local Offer provides information on support for children and young people aged 0–25 with Special Educational Needs and Disabilities. This includes Education, Health and Care Plans (EHCPs), specialist schools, and support services.',
          url: 'https://pre.hillingdon.gov.uk/send'
        },
        {
          q: 'How do I find childcare or nurseries?',
          a: 'Search for Ofsted-registered childcare in Hillingdon through the Family Information Service. Eligible 2, 3, and 4-year-olds can receive free childcare hours. Contact the Early Years team for help finding a suitable provider.',
          url: 'https://pre.hillingdon.gov.uk/families'
        }
      ]
    },
    {
      id: 'leisure',
      name: 'Parks & Leisure',
      icon: '🏊',
      keywords: ['park', 'leisure', 'library', 'swimming', 'gym', 'sport', 'playground', 'event', 'theatre', 'activities', 'heritage', 'museum'],
      faqs: [
        {
          q: 'What parks and open spaces are in Hillingdon?',
          a: 'Hillingdon has over 200 parks and open spaces including Ruislip Lido, Ruislip Woods (a National Nature Reserve), Stockley Country Park, and numerous local parks. Many have playgrounds, sports facilities, and walking trails.',
          url: 'https://pre.hillingdon.gov.uk/parks-leisure'
        },
        {
          q: 'Where are Hillingdon\'s libraries?',
          a: 'Hillingdon has 17 libraries across the borough, offering free book borrowing, computer access, Wi-Fi, events, and activities. Key locations include Uxbridge Library, Hayes Library, and Ruislip Manor Library. Check the website for opening times.',
          url: 'https://pre.hillingdon.gov.uk/libraries'
        },
        {
          q: 'What is the HillingdonFirst card?',
          a: 'The HillingdonFirst card gives Hillingdon residents exclusive discounts on leisure, theatre shows, and other activities at council-run venues. It\'s free to apply and can be used at leisure centres, theatres, and heritage sites. Apply online at hillingdon.gov.uk/hillingdonfirst-card.',
          url: 'https://www.hillingdon.gov.uk/hillingdonfirst-card'
        },
        {
          q: 'What events are happening in Hillingdon?',
          a: 'Check discover.hillingdon.gov.uk for upcoming events including theatre shows, sports activities, library events, and heritage activities. Events are held across venues in the borough throughout the year.',
          url: 'https://discover.hillingdon.gov.uk'
        }
      ]
    },
    {
      id: 'planning',
      name: 'Planning & Building',
      icon: '🏗️',
      keywords: ['planning', 'building', 'permission', 'extension', 'development', 'application', 'building control'],
      faqs: [
        {
          q: 'How do I apply for planning permission?',
          a: 'Planning applications are submitted through the national Planning Portal at planningportal.co.uk. You can also view and comment on current planning applications in Hillingdon through the council\'s online planning register.',
          url: 'https://www.hillingdon.gov.uk/planning-building-control'
        },
        {
          q: 'Do I need planning permission for my extension?',
          a: 'Some home improvements fall under \'permitted development\' and don\'t need planning permission. This includes certain rear extensions, loft conversions, and outbuildings. Check the Planning Portal or contact Hillingdon\'s planning team for advice.',
          url: 'https://www.hillingdon.gov.uk/planning-building-control'
        }
      ]
    },
    {
      id: 'contact',
      name: 'Contact the Council',
      icon: '📞',
      keywords: ['contact', 'phone', 'email', 'opening hours', 'civic centre', 'address', 'complaint', 'feedback'],
      faqs: [
        {
          q: 'How do I contact Hillingdon Council?',
          a: 'You can contact us by:\n• Phone: 01895 250111 (main switchboard)\n• Online: hillingdon.gov.uk/get-touch\n• WhatsApp: Available via the website\n• In person: Civic Centre, High Street, Uxbridge, UB8 1UW\n• Social media: Facebook, X (Twitter), Instagram\n\nOffice hours are Monday to Friday, 9am to 5pm.',
          url: 'https://pre.hillingdon.gov.uk/get-touch'
        },
        {
          q: 'How do I make a complaint?',
          a: 'You can make a complaint online through the Hillingdon website, by phone, or in writing to the Civic Centre. We aim to respond within 10 working days. If you\'re not satisfied with the response, you can escalate to Stage 2 and then to the Local Government Ombudsman.',
          url: 'https://pre.hillingdon.gov.uk/get-touch'
        },
        {
          q: 'What are the Civic Centre opening hours?',
          a: 'The Civic Centre at High Street, Uxbridge, UB8 1UW is open Monday to Friday, 9am to 5pm. Some services require appointments — check the specific service page or call 01895 250111 before visiting.',
          url: 'https://pre.hillingdon.gov.uk/get-touch'
        }
      ]
    }
  ],

  // Quick action buttons shown on initial load
  quickActions: [
    { label: '🗑️ Bin collection day', query: 'When is my bin collection day?' },
    { label: '💷 Pay council tax', query: 'How do I pay my council tax?' },
    { label: '🔧 Report a repair', query: 'How do I report a repair?' },
    { label: '🚗 Parking permits', query: 'How do I apply for a parking permit?' },
    { label: '📞 Contact the council', query: 'How do I contact Hillingdon Council?' },
    { label: '♻️ What can I recycle?', query: 'What can I put in my recycling bin?' },
  ],

  // Emergency / important contacts
  emergencyInfo: {
    keywords: ['emergency', 'urgent', 'danger', 'fire', 'flood', 'gas leak', '999', 'police', 'ambulance'],
    response: '🚨 **For emergencies, always call 999.**\n\nFor urgent council matters outside office hours:\n• Housing emergencies: 01895 250111\n• Dangerous roads/trees: 01895 556000\n• Noise complaints (night): Out-of-hours noise team\n\nFor non-emergency police matters, call 101.'
  }
};

export default councilData;
