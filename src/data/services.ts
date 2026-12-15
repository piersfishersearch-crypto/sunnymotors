export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  summary: string;
  ctaLabel: string;
  href: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'scheduled-maintenance',
    number: '01',
    title: 'Scheduled Maintenance & Servicing',
    summary:
      'Routine inspection and manufacturer-aligned care for Mercedes-Benz passenger cars and vans at our Lekki facility.',
    ctaLabel: 'Book a Service',
    href: '/services/book',
  },
  {
    id: 'diagnostics',
    number: '02',
    title: 'Vehicle Diagnostics & Mechanical Care',
    summary:
      'Structured fault diagnosis, electrical checks, braking, and suspension attention handled by our dealership workshop.',
    ctaLabel: 'Schedule Inspection',
    href: '/services/book',
  },
  {
    id: 'genuine-parts',
    number: '03',
    title: 'Genuine Spare Parts Supply',
    summary:
      'Genuine Mercedes-Benz spare parts supplied through Weststar Associates Limited, the authorized general distributor in Nigeria.',
    ctaLabel: 'Request a Part',
    href: '/parts',
  },
  {
    id: 'fleet-vans',
    number: '04',
    title: 'Vans & Minibus After-Sales',
    summary:
      'Dedicated upkeep for V-Class and Sprinter passenger and commercial vehicles operating in Lagos.',
    ctaLabel: 'Explore Vans',
    href: '/vans',
  },
];

export const SERVICE_TIMELINE: ServiceStep[] = [
  {
    step: '01',
    title: 'Book',
    description:
      'Request your preferred Monday to Friday slot between 09:00 and 17:00 online, by phone, or via WhatsApp.',
  },
  {
    step: '02',
    title: 'Drop Off',
    description:
      'Arrive at 4 Otunba Adedoyin Ogungbe Crescent, Lekki Phase One, and review your vehicle notes with our advisor.',
  },
  {
    step: '03',
    title: 'Inspection',
    description:
      'Our technicians conduct a systematic inspection and confirm required work and parts before proceeding.',
  },
  {
    step: '04',
    title: 'Service',
    description:
      'Maintenance and repairs are carried out using genuine Mercedes-Benz parts supplied through the Weststar network.',
  },
  {
    step: '05',
    title: 'Pickup',
    description:
      'Collect your vehicle upon completion with clear next-step recommendations from our service desk.',
  },
];
