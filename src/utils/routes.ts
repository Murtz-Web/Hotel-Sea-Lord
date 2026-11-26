export type RouteId =
  | 'home'
  | 'about'
  | 'services'
  | 'rooms'
  | 'room-detail'
  | 'conference'
  | 'gallery'
  | 'contact';

export interface ResolvedRoute {
  id: RouteId;
  canonicalPath: string;
  roomSlug?: string;
  title: string;
  description: string;
}

const VALID_ROOM_SLUGS = new Set([
  'standard-non-a-c-room',
  'standard-a-c-room',
  'deluxe-a-c-room',
]);

const ROOM_META: Record<string, { title: string; description: string }> = {
  'standard-non-a-c-room': {
    title: 'Standard Non-A/C Room – Hotel Sea Lord Mumbai',
    description:
      'Airy, sunlit Standard Non-A/C rooms with balcony options and 24/7 room service opposite CSMT Station in South Mumbai. Book direct on StayFlexi.',
  },
  'standard-a-c-room': {
    title: 'Standard A/C Room – Hotel Sea Lord Mumbai',
    description:
      'Well-appointed air-conditioned guest rooms with modern fittings, complimentary Wi-Fi, and 24-hour housekeeping near CSMT Platform 18.',
  },
  'deluxe-a-c-room': {
    title: 'Deluxe A/C Room – Hotel Sea Lord Mumbai',
    description:
      'Spacious Deluxe A/C rooms with queen or king beds, private balconies, and traditional Hindustani hospitality in the heart of South Mumbai.',
  },
};

export function normalizePathname(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim().toLowerCase();
  if (!clean || clean === '/') return '/';
  const withoutTrailing = clean.replace(/\/+$/, '');
  return withoutTrailing.startsWith('/') ? withoutTrailing : `/${withoutTrailing}`;
}

export function resolveRoute(pathname: string): ResolvedRoute {
  const normalized = normalizePathname(pathname);

  if (normalized === '/' || normalized === '/index.html') {
    return {
      id: 'home',
      canonicalPath: '/',
      title: 'Hotel Sea Lord – Affordable Hotel Opp. CSMT, Mumbai',
      description:
        "Hotel Sea Lord, 167 P. D'Mello Road, opposite CSMT Platform 18, Mumbai. Clean, affordable A/C & Non-A/C rooms, 24/7 room service, and direct StayFlexi booking.",
    };
  }

  if (normalized === '/about-us' || normalized === '/about') {
    return {
      id: 'about',
      canonicalPath: '/about-us/',
      title: 'About Us – Hotel Sea Lord Mumbai',
      description:
        'Discover traditional Hindustani hospitality at Hotel Sea Lord in South Mumbai—minutes from CSMT Railway Station, Crawford Market, and Marine Drive.',
    };
  }

  if (normalized === '/services') {
    return {
      id: 'services',
      canonicalPath: '/services/',
      title: 'Services & Amenities – Hotel Sea Lord Mumbai',
      description:
        '24/7 room service, open-air Indian & Chinese restaurant, group booking kitchens, travel desk, airport transfers, accessible rooms, and free Wi-Fi.',
    };
  }

  if (
    normalized === '/room-gallery-view' ||
    normalized === '/rooms' ||
    normalized === '/hotel-search' ||
    normalized === '/hotel-cart' ||
    normalized === '/hotel-checkout'
  ) {
    return {
      id: 'rooms',
      canonicalPath: '/room-gallery-view/',
      title: 'Rooms & Suites – Hotel Sea Lord Mumbai',
      description:
        'Compare Standard Non-A/C, Standard A/C, and Deluxe A/C rooms at Hotel Sea Lord Mumbai and check live rates on our official StayFlexi booking engine.',
    };
  }

  if (normalized.startsWith('/rooms/')) {
    const slug = normalized.replace('/rooms/', '');
    if (VALID_ROOM_SLUGS.has(slug)) {
      const meta = ROOM_META[slug];
      return {
        id: 'room-detail',
        canonicalPath: `/rooms/${slug}/`,
        roomSlug: slug,
        title: meta.title,
        description: meta.description,
      };
    }
    return {
      id: 'rooms',
      canonicalPath: '/room-gallery-view/',
      title: 'Rooms & Suites – Hotel Sea Lord Mumbai',
      description:
        'Compare Standard Non-A/C, Standard A/C, and Deluxe A/C rooms at Hotel Sea Lord Mumbai.',
    };
  }

  if (normalized === '/banquet-conference' || normalized === '/conference') {
    return {
      id: 'conference',
      canonicalPath: '/banquet-conference/',
      title: 'Banquet & Conference – Hotel Sea Lord Mumbai',
      description:
        'Host executive meetings, corporate outings, and private banquets with our 24-hour Business Centre, AV facilities, and multi-cuisine catering near CSMT.',
    };
  }

  if (normalized === '/gallery-masonry' || normalized === '/gallery') {
    return {
      id: 'gallery',
      canonicalPath: '/gallery-masonry/',
      title: 'Photo Gallery – Hotel Sea Lord Mumbai',
      description:
        'Explore rooms, heritage lobby, open-air dining, and banquet spaces at Hotel Sea Lord, Carnac Bunder, South Mumbai.',
    };
  }

  if (normalized === '/contact-us' || normalized === '/contact') {
    return {
      id: 'contact',
      canonicalPath: '/contact-us/',
      title: 'Contact & Directions – Hotel Sea Lord Mumbai',
      description:
        "Reach Hotel Sea Lord at 167 P. D'Mello Road, Opp. CSMT Platform 18, Mumbai 400001. Call +91-9930599308 or email stay@hotelsealord.com.",
    };
  }

  return {
    id: 'home',
    canonicalPath: '/',
    title: 'Hotel Sea Lord – South Mumbai Hotel Opp. CSMT Station',
    description:
      "Stay at Hotel Sea Lord, 167 P. D'Mello Road, opposite CSMT Platform 18, South Mumbai.",
  };
}
