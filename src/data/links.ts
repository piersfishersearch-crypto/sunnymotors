import { BUSINESS } from './business';

const encodedAddress = encodeURIComponent(BUSINESS.address);

export const LINKS = {
  officialDealerPage: 'https://www.mercedes-benz.com.ng/locate-us/sunny-motors-limited-lekki/',
  virtualShowroom: 'https://www.mercedes-benz.com.ng/locate-us/sunny-motors-limited-lekki/',
  mercedesNigeriaLocate: 'https://www.mercedes-benz.com.ng/locate-us/',
  mercedesNigeriaHome: 'https://www.mercedes-benz.com.ng',
  mercedesNigeriaLinkedIn: 'https://ng.linkedin.com/company/mercedesbenznigeria',
  instagram: 'https://www.instagram.com/sunnymotorss',
  whatsapp: 'https://wa.me/2348084660259',
  googleMapsDirections: `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`,
  googleMapsEmbed: `https://www.google.com/maps?q=${encodedAddress}&output=embed`,
  googleReviews: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Sunny Motors Limited Lekki 4 Otunba Adedoyin Ogungbe Cres Lagos'
  )}`,
  supportingSources: [
    {
      title: 'Official Mercedes-Benz Nigeria Dealer Page — Sunny Motors Limited (Lekki)',
      url: 'https://www.mercedes-benz.com.ng/locate-us/sunny-motors-limited-lekki/',
      category: 'Official Dealer Listing',
      description: 'Official dealer listing, Lekki Phase 1 address, contact number, opening hours, and virtual showroom access.',
    },
    {
      title: 'Mercedes-Benz Nigeria — Locate Us',
      url: 'https://www.mercedes-benz.com.ng/locate-us/',
      category: 'Authorized Network',
      description: 'Official directory of accredited Mercedes-Benz dealerships in Nigeria.',
    },
    {
      title: 'Mercedes-Benz Nigeria Home',
      url: 'https://www.mercedes-benz.com.ng',
      category: 'Official Brand Site',
      description: 'Official Mercedes-Benz Nigeria portal for full model specifications and corporate information.',
    },
    {
      title: 'Mercedes-Benz Nigeria on LinkedIn',
      url: 'https://ng.linkedin.com/company/mercedesbenznigeria',
      category: 'Corporate Channel',
      description: 'Official LinkedIn presence for Mercedes-Benz Nigeria / Weststar Associates Limited.',
    },
    {
      title: 'Sunny Motors Instagram (@sunnymotorss)',
      url: 'https://www.instagram.com/sunnymotorss',
      category: 'Dealership Social',
      description: 'Official dealership Instagram channel with 8.8K+ followers.',
    },
    {
      title: 'Motoring World NG — 2025 Models at Accredited Showrooms',
      url: 'https://motoringworldng.com/mercedes-benz-2025-models-now-available-at-nigerian-showrooms',
      category: 'Press Coverage',
      description: 'Editorial coverage on 2025 Mercedes-Benz models available through Nigerian accredited showrooms.',
    },
    {
      title: 'Finelib Directory — Sunny Motors Limited',
      url: 'https://www.finelib.com/listing/Sunny-Motors-Limited/16538/',
      category: 'Business Directory',
      description: 'Third-party Nigerian business directory listing for Sunny Motors Limited.',
    },
    {
      title: 'NaijaTechGuide — Mercedes-Benz Accredited Distributors',
      url: 'https://www.naijatechguide.com/mercedes-benz-accredited-distributors.html',
      category: 'Reference Directory',
      description: 'Overview of Weststar Associates Limited and accredited Mercedes-Benz dealerships across Nigeria.',
    },
    {
      title: 'Africabz Business Listing — Sunny Motors',
      url: 'https://ng.africabz.com/lagos/sunny-motors-117790',
      category: 'Business Directory',
      description: 'Third-party Lagos business profile referencing Sunny Motors Limited.',
    },
  ],
} as const;
