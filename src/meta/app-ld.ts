import { about } from '@/data/about'

export async function GET_APP_LD() {
  const { ld } = about
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: ['Ward Khaddour'],
    url: 'https://ward-khaddour.vercel.app',
    image: 'https://ward-khaddour.vercel.app/og-image.png',
    jobTitle: ld.jobTitle,
    worksFor: {
      '@type': 'Organization',
      name: ld.worksFor,
    },
    sameAs: [
      'https://github.com/WardKhaddour',
      'https://linkedin.com/in/ward-khaddour',
    ],
    knowsAbout: ld.knowsAbout,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: ld.alumniOf,
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'SY',
      addressLocality: ld.addressLocality,
    },
  }
}
