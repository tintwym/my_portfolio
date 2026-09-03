import { site } from '@/data/content';
import { getSiteUrl } from '@/lib/site-url';

export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    alternateName: site.knownAs,
    jobTitle: 'Full-Stack Developer',
    description: site.meta.description,
    email: site.email,
    telephone: site.phone,
    url: getSiteUrl().toString(),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Singapore',
      addressCountry: 'SG',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'National University of Singapore (ISS)',
      },
    ],
    knowsAbout: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'Laravel',
      'REST APIs',
      'Flutter',
    ],
    sameAs: [site.linkedin, site.github],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
