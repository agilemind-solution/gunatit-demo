// Single source of truth for the Gunatit Infrastructure concept demo.
// Everything here was compiled from public sources (MCA records, GujRERA numbers
// quoted on portals, the Antilia One brochure, property portals, Pacifica's Allure page)
// on 29 Nov 2026. Fields marked `verify: true` MUST be confirmed with the client.
//
// Images are temporarily hot-linked from portals / partner sites. Replace them with the
// client's original renders: drop files into public/assets/img/<slug>/ and point the
// `images` arrays at '/assets/img/<slug>/<file>'.

export const site = {
  name: 'Gunatit Infrastructure',
  legalName: 'Gunatit Infrastructure Pvt. Ltd.',
  short: 'Gunatit',
  cin: 'U70109GJ2018PTC100597',
  founded: 2018,
  // Primary number printed on the Antilia One brochure; WhatsApp number from @gunatitinfra (verify both)
  phone: '+91 72720 02244',
  phoneRaw: '917272002244',
  whatsapp: '+91 75728 68868',
  whatsappRaw: '917572868868',
  email: 'info@gunatitinfrastructure.com',
  salesOffice: 'B/H Trisha Hospital, Nr. Nirnay Nagar Underpass, Ghatlodia, Ahmedabad 380061',
  registeredOffice: '8 Narayan Bungalow Part 2, Nr. Prasang Party Plot, Gota, Ahmedabad, Gujarat',
  // Logo: drop the real file at public/assets/img/gunatit-logo.png and it is used first.
  logoSources: ['/assets/img/gunatit-logo.png', 'https://www.propertybaazi.com/media/builders/bldr_1689e3e25f694932ab243c4b83b8da3d/logo.webp', 'https://imgcdn.houssed.com/assets/Files/Developer/FirmLogos/93ca5ef8f8091d6a450a30d679cba2cd.webp'],
  instagram: 'https://www.instagram.com/gunatitinfra/',
  facebook: 'https://www.facebook.com/gunatitinfra/',
  directors: [
    // As filed with the Ministry of Corporate Affairs. Roles/titles and photos to be supplied by the client.
    { name: 'Rameshbhai S. Patel', role: 'Director', initials: 'RP', photo: '' },
    { name: 'Yogesh R. Patel', role: 'Director', initials: 'YP', photo: '' },
    { name: 'Mayur M. Gurjar', role: 'Director', initials: 'MG', photo: '' },
  ],
};

const HOUSSED = 'https://imgcdn.houssed.com/assets/Files/Projects/7958/';
const SQY = 'https://static.squareyards.com/resources/images/ahmedabad/project-image/gunatit-antilia-one-project-';
const ZEN = 'https://zenith.spaceageconsultants.com/_next/static/media/';
const PAC = 'https://pacificacompanies.co.in/wp-content/uploads/2026/06/';

export const projects = [
  {
    slug: 'zenith',
    name: 'Zenith',
    tagline: '4 BHK homes and 5 BHK duplex sky villas on 132 Ft Ring Road',
    status: 'New launch',
    statusKey: 'launch',
    locality: 'Naranpura',
    address: '132 Feet Ring Road, Naranpura, Ahmedabad',
    partner: 'A joint project with Pacifica Companies',
    configs: ['4 BHK', '5 BHK duplex'],
    rera: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/Ahmedabad Municipal Corporation/MAA17434/081026/311231',
    floors: 21, wings: 4, hue: 4,
    coords: [23.0552, 72.5462],
    featured: true,
    summary:
      'Zenith is a collection of large 4 BHK homes and 5 BHK duplex sky villas in four towers on 132 Ft Ring Road. Residents live above a landscaped podium raised from the street, with a pool, mini theatre, banquet hall, mandir and derasar, and more than forty shared spaces.',
    facts: [
      ['Homes', '4 BHK and 5 BHK duplex sky villas'],
      ['Towers', '4 towers, 2B + G + 21 floors'],
      ['Status', 'New launch, RERA registered Oct 2026'],
      ['Partner', 'Pacifica Companies'],
    ],
    plans: [
      { type: '4 BHK', area: '3,695 to 4,410 sq ft super built-up' },
      { type: '5 BHK duplex sky villa', area: 'Shared on request' },
    ],
    amenities: ['Swimming pool and splash pool', 'Steam and sauna', 'Gymnasium', 'Yoga pavilion', 'Mini theatre', 'Banquet hall', 'Double-height lounge', 'Business centre', 'Library and co-working', 'Box cricket', 'Play court', 'Amphitheatre', 'Reflection pool with mist fountains', 'Mandir', 'Derasar and upashray', 'Children play area', 'Senior citizen seating', 'Escalator to podium'],
    connectivity: [['Ankur Road', '5 minutes'], ['Vijay Nagar metro', '7 minutes'], ['Sabarmati railway station', '15 minutes'], ['Airport', '25 minutes']],
    images: [ZEN + 'hero-towers.1qz5lb-o9g1vg.jpg', ZEN + 'zenith-03.2db6r82oe620k.jpg', ZEN + 'hero-aerial.0qbrziu3zlr4h.webp', ZEN + 'zenith-01.2u32dampl02_8.jpg', ZEN + 'zenith-02.0h7s_yo_utum3.jpg', ZEN + 'amenity-mandir-podium.1cdnf91ots6m6.jpg'],
    verify: true,
  },
  {
    slug: 'allure',
    name: 'Allure',
    tagline: 'Spacious 3 BHK homes in the heart of Naranpura',
    status: 'New launch',
    statusKey: 'launch',
    locality: 'Naranpura',
    address: 'Naranpura, Ahmedabad',
    partner: 'A joint development with Pacifica Companies',
    configs: ['3 BHK'],
    rera: 'MAA17432/081026/311230',
    floors: 14, wings: 2, hue: 0,
    coords: [23.0591, 72.5479],
    summary:
      'Allure is a new 3 BHK community in Naranpura, developed together with Pacifica Companies. Homes are planned for cross-ventilation and natural light, with a long list of shared spaces for every generation of the family, from a toddler play area to a senior citizen park and a satsang hall.',
    facts: [
      ['Homes', '3 BHK apartments'],
      ['Status', 'New launch, RERA registered Oct 2026'],
      ['Partner', 'Pacifica Companies'],
      ['Location', 'Naranpura, Ahmedabad'],
    ],
    plans: [{ type: '3 BHK', area: 'Shared on request', note: 'Floor plans with the brochure' }],
    amenities: ['Entrance foyer', 'Gymnasium', 'Indoor games', 'Toddler play area', 'Children play area', 'Party lawn', 'Senior citizen park', 'Jogging track', 'Yoga and satsang hall', 'Library and co-working', 'Tuition room', 'Upashraya', 'Temple', 'Guest room', 'Multipurpose court', 'Water body', 'EV charging', 'CCTV surveillance room'],
    connectivity: [['Naranpura', 'Established residential neighbourhood'], ['Schools', 'Several reputed schools nearby'], ['Ahmedabad Metro', 'Short drive']],
    images: [PAC + 'Allure-01.jpg', PAC + 'Allure-05.jpg', PAC + 'Allure-03.jpg', PAC + 'Allure-06.jpg', PAC + 'Allure-07.jpg'],
    verify: true,
  },
  {
    slug: 'antilia-anant',
    name: 'Antilia Anant',
    tagline: '2 and 3 BHK homes off Shastri Nagar Road',
    status: 'Ready to move',
    statusKey: 'ready',
    locality: 'Naranpura',
    address: 'Nr. Happy Home Apartment, Shastri Nagar Road, Naranpura, Ahmedabad',
    configs: ['2 BHK', '3 BHK'],
    rera: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/MAA10484/200722',
    floors: 14, wings: 3, hue: 1,
    coords: [23.0631, 72.5513],
    rating: { value: '4.3', count: 39, source: 'Google, Nov 2026' },
    summary:
      'Three towers of 2 and 3 BHK homes in Naranpura, finished and ready for families to move in. Antilia Anant pairs practical, Vaastu-aware layouts with a landscaped garden, a community club and play courts, a short walk from schools, hospitals and daily shopping.',
    facts: [
      ['Homes', '2 and 3 BHK apartments'],
      ['Towers', '3 towers, 14 floors'],
      ['Carpet area', 'About 850 to 1,215 sq ft'],
      ['Status', 'Ready to move'],
    ],
    plans: [
      { type: '2 BHK', area: '≈ 851 sq ft carpet' },
      { type: '3 BHK', area: '≈ 990 sq ft carpet' },
      { type: '3 BHK large', area: '≈ 1,213 sq ft carpet' },
    ],
    amenities: ['Community club', 'Gymnasium', 'Indoor games', 'Basketball court', 'Multipurpose play court', 'Cycle track', 'Kids play area', 'Yoga room', 'Meditation zone', 'Party lawn', 'Gazebo', 'Themed landscape garden', 'Pet park', 'Rainwater harvesting', 'Organic waste converter', 'Smart locks', 'CCTV surveillance', 'Fire-fighting system'],
    connectivity: [['Schools', "St. Xavier's, Vishvaniketan and more nearby"], ['Hospitals', 'Several within the neighbourhood'], ['Shastri Nagar Road', 'Direct access']],
    images: [HOUSSED + 'Project%20Image/c3e7df53ef8c315fc7cf178b293cc30b.webp', HOUSSED + 'Project%20Image/9913bdcf1d7903f9a59793b9e5a5fead.webp', HOUSSED + 'Project%20Image/7489d5b4bc75827f0e5d01345b84343a.webp', HOUSSED + 'Amenities/8e8effd3288dd1249ee52f9181cd89a8.webp', HOUSSED + 'Amenities/d20868187e2d2487ebad513659521da2.webp'],
    verify: true,
  },
  {
    slug: 'antilia-one',
    name: 'Antilia One',
    tagline: '3 and 3.5 BHK homes, a minute from the metro',
    status: 'Ready to move',
    statusKey: 'ready',
    locality: 'Ghatlodia',
    address: 'B/H Trisha Hospital, Nr. Nirnay Nagar Underpass, Ghatlodia, Ahmedabad 380061',
    configs: ['3 BHK', '3.5 BHK'],
    rera: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA09240/271021',
    redevelopment: true,
    floors: 12, wings: 3, hue: 2,
    coords: [23.0742, 72.5551],
    summary:
      'A redevelopment of 200 homes across three blocks on 1.11 acres. Antilia One offers 3 BHK homes and 3.5 BHK homes with a separate study, two lifts in every block and a clubhouse with gym, indoor games and an outdoor theatre, all a minute from the metro.',
    facts: [
      ['Homes', '200 homes, 3 and 3.5 BHK'],
      ['Land', '1.11 acres, three blocks'],
      ['Lifts', '2 high-speed lifts per block'],
      ['Status', 'Ready to move'],
    ],
    plans: [
      { type: '3 BHK', area: '147 sq yd (Blocks A, B)' },
      { type: '3.5 BHK with study', area: '190 to 193 sq yd (Blocks A, C)' },
    ],
    amenities: ['Class entrance', 'School bus drop-off', 'Entrance foyer and waiting area', '2 lifts in each block', '24-hour water', 'Club house', 'Gymnasium', 'Children play area', 'Indoor games', 'Outdoor theatre', 'Multipurpose hall', 'Outdoor seating', 'Elders seating area', '24-hour security', 'Fire safety system', 'DG power backup'],
    connectivity: [['Metro station', '1 minute'], ['Ashram Road', '5 minutes'], ['GSRTC bus stop', '5 minutes'], ['Airport', '15 minutes'], ['Kalupur railway station', '20 minutes']],
    specs: [
      ['Structure', 'Earthquake-resistant RCC frame structure'],
      ['Flooring', 'Designer vitrified tiles'],
      ['Kitchen', 'Mirror-polished black granite platform with SS sink, decorative tiles up to lintel'],
      ['Doors and windows', 'Laminate main door, flush internal doors, aluminium sliding windows'],
      ['Bathrooms', 'Glazed tiles up to lintel, anti-skid flooring'],
      ['Electrical', 'Three-phase concealed copper wiring, modular switches, AC point in master bedroom'],
      ['Lifts', 'Two automatic high-speed lifts per block, 8 persons'],
      ['Security', '24 x 7 security with CCTV, fire safety'],
    ],
    images: [SQY + 'tower-view1-6740.jpg', SQY + 'project-large-image1-8384.jpg', SQY + 'tower-view10-6028.jpg', SQY + 'amenities-features1-2608.jpg', SQY + 'apartment-interiors1-2942.jpg'],
    brochureFacts: true,
    verify: true,
  },
  {
    slug: 'antilia',
    name: 'Antilia',
    tagline: 'The redevelopment of Som Gokul, now 160 new homes',
    status: 'Ready to move',
    statusKey: 'ready',
    locality: 'Nava Vadaj',
    address: 'Som Gokul Flats, B/H Trisha Hospital, Nr. Nirnay Nagar Underpass, Akhbar Nagar, Ahmedabad',
    configs: ['3 BHK'],
    rera: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA07140/150620',
    redevelopment: true,
    floors: 13, wings: 2, hue: 3,
    coords: [23.0735, 72.5562],
    summary:
      'Antilia replaced the ageing Som Gokul Apartments with 160 modern 3 BHK homes on 0.98 acres. Its families now live in new homes with lifts, covered parking, a clubhouse and a landscaped garden. Launched in 2020, possession began in 2024.',
    facts: [
      ['Homes', '160 homes, 3 BHK'],
      ['Land', '0.98 acres'],
      ['Timeline', 'Launched 2020, possession 2024'],
      ['Status', 'Ready to move'],
    ],
    plans: [{ type: '3 BHK', area: '≈ 925 sq ft carpet' }],
    amenities: ['Club house', 'Gymnasium', 'Indoor games', 'Children play area', 'Landscaped garden', 'Closed car parking', 'Lifts', 'Power backup', 'CCTV', '24-hour security', 'Fire safety', 'Internal roads and footpaths'],
    connectivity: [["Shachi Women's Hospital", '500 m'], ['Ranip metro station', '1.5 km'], ['Sabarmati Jn metro', '3.5 km'], ['Subhash Bridge', '4 km'], ['Airport', '10.5 km']],
    images: ['https://housing-images.n7net.in/012c1500/26072cb15c3ed9ac8a75ae1e3668d5c5/v0/medium.jpeg', 'https://housing-images.n7net.in/012c1500/52bdc7396205cdbe2410964ffd0a9dbf/v0/medium.jpeg', 'https://housing-images.n7net.in/4f2250e8/74519069b0e4b9db0e5abbd8462a97d3/v0/medium/gunatit_antilia-nava_vadaj-ahmedabad-gunatit_infrastructure_private_limited.jpeg'],
    verify: true,
  },
];

// Company timeline from MCA and GujRERA registration dates (verify with client).
export const timeline = [
  { year: '2018', text: 'Gunatit Infrastructure Pvt. Ltd. is incorporated in Ahmedabad.' },
  { year: '2020', text: 'Antilia, the redevelopment of Som Gokul Apartments, is registered with GujRERA.' },
  { year: '2021', text: 'Antilia One, a second redevelopment of 200 homes in Ghatlodia, is registered.' },
  { year: '2022', text: 'Antilia Anant brings 2 and 3 BHK homes to Naranpura.' },
  { year: '2024', text: 'Families move into Antilia.' },
  { year: '2026', text: 'Zenith and Allure launch in Naranpura, both with Pacifica Companies.' },
];

export const redevSteps = [
  { title: 'First conversation', text: 'We meet the society committee, walk the building and understand what members want from their new homes.' },
  { title: 'Feasibility and offer', text: 'Our team studies the plot, the permissible FSI and the approvals involved, then shares a written offer: new carpet area, rent during construction and timelines.' },
  { title: 'Member consent', text: 'Under Gujarat law, redevelopment needs the consent of at least 75% of members of a society that is 25 years or older. We present the offer to every member and answer questions in person.' },
  { title: 'Approvals and agreements', text: 'Development agreement, RERA registration and AUDA/AMC plan approvals, with every document shared with the committee.' },
  { title: 'Construction and handover', text: 'Rent for members during construction is agreed upfront, progress is shared throughout, and members come home to a new building with lifts, parking and amenities.' },
];
