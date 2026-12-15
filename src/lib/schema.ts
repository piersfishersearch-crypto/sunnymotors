import { BUSINESS } from '../data/business';
import { LINKS } from '../data/links';
import type { FaqItem } from '../data/faq';

export function buildAutoDealerSchema(origin = '') {
  return {
    '@context': 'https://schema.org',
    '@type': ['AutoDealer', 'LocalBusiness'],
    name: BUSINESS.name,
    url: origin || LINKS.officialDealerPage,
    telephone: BUSINESS.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '4 Otunba Adedoyin Ogungbe Cres, Lekki Phase One',
      addressLocality: 'Lagos',
      addressCountry: BUSINESS.countryCode,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    sameAs: [LINKS.instagram, LINKS.officialDealerPage],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS.googleRating,
      reviewCount: BUSINESS.googleReviewCount,
    },
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(crumbs: Array<{ name: string; item: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}
