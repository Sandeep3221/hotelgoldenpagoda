const BASE = 'https://www.hotelgoldenpagoda.com';

const metadata = {
  index: {
    title: 'Hotel Golden Pagoda | Hotel on MG Marg, Gangtok, Sikkim',
    description:
      'Hotel Golden Pagoda — a boutique hotel right on M.G. Marg, Gangtok. Comfortable rooms, rooftop restaurant & bar, all-day dining and free Wi-Fi. Book direct for the best rates.',
    keywords:
      'hotel on MG Marg Gangtok, hotel near MG Marg, hotel in Gangtok, Sikkim hotel, Golden Pagoda Gangtok',
    alternates: {
      canonical: `${BASE}/`,
    },
    openGraph: {
      type: 'website',
      url: `${BASE}/`,
      title: 'Hotel Golden Pagoda — On M.G. Marg, Gangtok',
      description: 'Stay in the heart of Gangtok, steps from M.G. Marg.',
      images:
        'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=70',
    },
  },
  about: {
    title: 'About Us | Hotel Golden Pagoda — Hotel on MG Marg, Gangtok',
    description:
      'Discover Hotel Golden Pagoda — a family-run hotel in a prime location on M.G. Marg, Gangtok. Explore our story and our interactive location map of nearby attractions.',
    alternates: { canonical: `${BASE}/about` },
    openGraph: { url: `${BASE}/about`, title: 'About Us | Hotel Golden Pagoda' },
  },
  rooms: {
    title: 'Rooms & Suites | Hotel Golden Pagoda, MG Marg Gangtok',
    description:
      'Explore the Deluxe Room, Premier Valley View and Golden Pagoda Suite at Hotel Golden Pagoda on M.G. Marg, Gangtok. Book direct for the best rates.',
    alternates: { canonical: `${BASE}/rooms` },
    openGraph: { url: `${BASE}/rooms`, title: 'Rooms & Suites | Hotel Golden Pagoda' },
  },
  explore: {
    title: 'Explore Sikkim — Gangtok & 6 Districts Travel Guide | Hotel Golden Pagoda',
    description:
      'A complete guide to Gangtok and Sikkim from M.G. Marg: places to visit across all 6 districts, festivals, permits & documents, travel tips, transport and FAQs.',
    alternates: { canonical: `${BASE}/explore` },
    openGraph: { url: `${BASE}/explore`, title: 'Explore Sikkim | Hotel Golden Pagoda' },
  },
  contact: {
    title: 'Contact Us | Hotel Golden Pagoda, MG Marg Gangtok',
    description:
      'Contact Hotel Golden Pagoda on M.G. Marg, Gangtok — address, phone, email, WhatsApp, map and enquiry form. Read our Privacy Policy and Terms.',
    alternates: { canonical: `${BASE}/contact` },
    openGraph: { url: `${BASE}/contact`, title: 'Contact Us | Hotel Golden Pagoda' },
  },
  'live-conditions': {
    title: 'Live Weather, Disaster Alerts & Road Conditions in Sikkim | Hotel Golden Pagoda',
    description:
      'Live weather forecasts for Gangtok, Tsomgo, Nathu La, Lachung and all 6 Sikkim districts, plus disaster alerts and road conditions from official sources.',
    alternates: { canonical: `${BASE}/live-conditions` },
    openGraph: { url: `${BASE}/live-conditions`, title: 'Live Conditions | Hotel Golden Pagoda' },
  },
  'rooms/deluxe': {
    title: 'Deluxe Room | Hotel Golden Pagoda, MG Marg Gangtok',
    description:
      'Deluxe Room at Hotel Golden Pagoda on M.G. Marg, Gangtok — room size, facilities, amenities and high-resolution photos. Book direct for the best rate.',
    alternates: { canonical: `${BASE}/rooms/deluxe` },
    openGraph: { url: `${BASE}/rooms/deluxe`, title: 'Deluxe Room | Hotel Golden Pagoda' },
  },
  'rooms/premier': {
    title: 'Premier Valley View | Hotel Golden Pagoda, MG Marg Gangtok',
    description:
      'Premier Valley View at Hotel Golden Pagoda on M.G. Marg, Gangtok — room size, facilities, amenities and high-resolution photos. Book direct for the best rate.',
    alternates: { canonical: `${BASE}/rooms/premier` },
    openGraph: { url: `${BASE}/rooms/premier`, title: 'Premier Valley View | Hotel Golden Pagoda' },
  },
  'rooms/suite': {
    title: 'Golden Pagoda Suite | Hotel Golden Pagoda, MG Marg Gangtok',
    description:
      'Golden Pagoda Suite at Hotel Golden Pagoda on M.G. Marg, Gangtok — room size, facilities, amenities and high-resolution photos. Book direct for the best rate.',
    alternates: { canonical: `${BASE}/rooms/suite` },
    openGraph: { url: `${BASE}/rooms/suite`, title: 'Golden Pagoda Suite | Hotel Golden Pagoda' },
  },
  'explore/gangtok': {
    title: 'Gangtok District, East Sikkim — Places to Visit | Explore Sikkim · Hotel Golden Pagoda',
    description:
      'Places to visit in Gangtok district, East Sikkim: sightseeing, distances from M.G. Marg Gangtok, ideal times and travel tips from Hotel Golden Pagoda.',
    alternates: { canonical: `${BASE}/explore/gangtok` },
    openGraph: { url: `${BASE}/explore/gangtok`, title: 'Gangtok District | Hotel Golden Pagoda' },
  },
  'explore/mangan': {
    title: 'Mangan District, North Sikkim — Places to Visit | Explore Sikkim · Hotel Golden Pagoda',
    description:
      'Places to visit in Mangan district, North Sikkim: sightseeing, distances from M.G. Marg Gangtok, ideal times and travel tips from Hotel Golden Pagoda.',
    alternates: { canonical: `${BASE}/explore/mangan` },
    openGraph: { url: `${BASE}/explore/mangan`, title: 'Mangan District | Hotel Golden Pagoda' },
  },
  'explore/namchi': {
    title: 'Namchi District, South Sikkim — Places to Visit | Explore Sikkim · Hotel Golden Pagoda',
    description:
      'Places to visit in Namchi district, South Sikkim: sightseeing, distances from M.G. Marg Gangtok, ideal times and travel tips from Hotel Golden Pagoda.',
    alternates: { canonical: `${BASE}/explore/namchi` },
    openGraph: { url: `${BASE}/explore/namchi`, title: 'Namchi District | Hotel Golden Pagoda' },
  },
  'explore/gyalshing': {
    title:
      'Gyalshing District, West Sikkim — Places to Visit | Explore Sikkim · Hotel Golden Pagoda',
    description:
      'Places to visit in Gyalshing district, West Sikkim: sightseeing, distances from M.G. Marg Gangtok, ideal times and travel tips from Hotel Golden Pagoda.',
    alternates: { canonical: `${BASE}/explore/gyalshing` },
    openGraph: { url: `${BASE}/explore/gyalshing`, title: 'Gyalshing District | Hotel Golden Pagoda' },
  },
  'explore/pakyong': {
    title: 'Pakyong District, East Sikkim — Places to Visit | Explore Sikkim · Hotel Golden Pagoda',
    description:
      'Places to visit in Pakyong district, East Sikkim: sightseeing, distances from M.G. Marg Gangtok, ideal times and travel tips from Hotel Golden Pagoda.',
    alternates: { canonical: `${BASE}/explore/pakyong` },
    openGraph: { url: `${BASE}/explore/pakyong`, title: 'Pakyong District | Hotel Golden Pagoda' },
  },
  'explore/soreng': {
    title: 'Soreng District, West Sikkim — Places to Visit | Explore Sikkim · Hotel Golden Pagoda',
    description:
      'Places to visit in Soreng district, West Sikkim: sightseeing, distances from M.G. Marg Gangtok, ideal times and travel tips from Hotel Golden Pagoda.',
    alternates: { canonical: `${BASE}/explore/soreng` },
    openGraph: { url: `${BASE}/explore/soreng`, title: 'Soreng District | Hotel Golden Pagoda' },
  },
};

export default metadata;
