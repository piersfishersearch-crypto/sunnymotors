import { IMAGES } from './images';

export interface NavPreviewItem {
  label: string;
  description: string;
  to: string;
  imageUrl?: string;
}

export const MEGA_MENUS: Record<'models' | 'services', NavPreviewItem[]> = {
  models: [
    {
      label: 'All Passenger Models',
      description: 'Explore sedans, coupes, SUVs, and the EQ electric range.',
      to: '/models',
      imageUrl: IMAGES.sClassPrimary.url,
    },
    {
      label: 'SUVs & G-Class',
      description: 'GLA, GLC, GLE, GLS, and the iconic G-Class.',
      to: '/models?category=SUVs',
      imageUrl: IMAGES.glePrimary.url,
    },
    {
      label: 'Vans & Minibuses',
      description: 'V-Class executive tourer and Sprinter commercial fleet.',
      to: '/vans',
      imageUrl: IMAGES.vClassPrimary.url,
    },
    {
      label: 'Virtual Showroom',
      description: 'Preview the stage and launch the official virtual showroom.',
      to: '/showroom',
      imageUrl: IMAGES.showroomHero.url,
    },
  ],
  services: [
    {
      label: 'After-Sales Service',
      description: 'Overview of scheduled maintenance and workshop care.',
      to: '/services',
      imageUrl: IMAGES.serviceBay.url,
    },
    {
      label: 'Book a Service',
      description: 'Request a Monday to Friday service slot in Lekki.',
      to: '/services/book',
      imageUrl: IMAGES.detailWorkshopLift.url,
    },
    {
      label: 'Genuine Spare Parts',
      description: 'Parts supplied through Weststar Associates Limited.',
      to: '/parts',
      imageUrl: IMAGES.detailWheel.url,
    },
    {
      label: 'Book a Test Drive',
      description: 'Arrange a weekday test drive at our Lekki showroom.',
      to: '/test-drive',
      imageUrl: IMAGES.heroMain.url,
    },
  ],
};

export const FOOTER_COLUMNS = [
  {
    title: 'Models',
    links: [
      { label: 'All Models', to: '/models' },
      { label: 'Virtual Showroom', to: '/showroom' },
      { label: 'Vans & Minibuses', to: '/vans' },
      { label: 'Book a Test Drive', to: '/test-drive' },
      { label: 'Gallery', to: '/gallery' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'After-Sales Overview', to: '/services' },
      { label: 'Book a Service', to: '/services/book' },
      { label: 'Genuine Spare Parts', to: '/parts' },
      { label: 'Finance Enquiry', to: '/finance' },
      { label: 'Trade-In Enquiry', to: '/trade-in' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Sunny Motors', to: '/about' },
      { label: 'Weststar Network', to: '/weststar' },
      { label: 'Visit Us in Lekki', to: '/visit' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
  {
    title: 'Legal & Sources',
    links: [
      { label: 'Sources & Links', to: '/sources' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Use', to: '/terms' },
    ],
  },
];
