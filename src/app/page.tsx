import type { Viewport } from 'next';
import Dive from '@/components/Dive';

// Phones get the laptop layout scaled down ("desktop site"): the dive is built for a wide screen. The CV keeps device-width.
// initialScale must be explicitly unset: Next defaults it to 1, which stops phones zooming out to fit.
export const viewport: Viewport = { themeColor: '#07040f', width: 1200, initialScale: undefined };
import { profile } from '@/content/data';

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.role, email: `mailto:${profile.email}`, url: '/', sameAs: [profile.github, profile.linkedin], address: { '@type': 'PostalAddress', addressLocality: 'Duisburg', addressCountry: 'DE' } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Dive />
    </>
  );
}
