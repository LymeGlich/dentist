import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { faqData, homeData } from '../../../mocks/home';

export default function SchemaMarkup() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://example.com';
  const ogImage =
    'https://storage.readdy-site.link/project_files/f0928933-e9d6-43e4-b251-f68336ab5805/ac41d1a2-bcca-4fe9-87a7-70de687cb332_ChatGPT-Image-May-14-2026-12_50_25-PM.png?v=62c3fdd807e4d89b27575b4eacc642e5';

  const dayMap: Record<string, string> = {
    Sat: 'Saturday',
    Sun: 'Sunday',
    Mon: 'Monday',
    Tue: 'Tuesday',
    Wed: 'Wednesday',
    Thu: 'Thursday',
    Fri: 'Friday',
  };

  const getDaysArray = (dayStr: string): string[] => {
    if (dayStr.includes(' - ')) {
      const [start, end] = dayStr.split(' - ');
      const allDays = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      const startIdx = allDays.indexOf(start);
      const endIdx = allDays.indexOf(end);
      if (startIdx === -1 || endIdx === -1) return [dayMap[start] || start];
      if (startIdx <= endIdx) {
        return allDays.slice(startIdx, endIdx + 1).map((d) => dayMap[d] || d);
      }
      // Wrap around (e.g., Fri - Mon)
      return [
        ...allDays.slice(startIdx),
        ...allDays.slice(0, endIdx + 1),
      ].map((d) => dayMap[d] || d);
    }
    return [dayMap[dayStr] || dayStr];
  };

  const openingHours = homeData.workingHours
    .filter((h) => h.hours !== 'Closed')
    .map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: getDaysArray(h.dayEn),
      opens: '10:00',
      closes: '21:00',
    }));

  const dentistSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: homeData.clinicName,
    image: ogImage,
    '@id': `${siteUrl}/#dentist`,
    url: siteUrl,
    telephone: homeData.phone,
    email: homeData.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: isRTL ? homeData.addressAr : homeData.address,
      addressLocality: 'Qena',
      addressRegion: 'Qena',
      addressCountry: 'EG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '26.1551',
      longitude: '32.7160',
    },
    hasMap:
      'https://www.google.com/maps/dir/?api=1&destination=26.1551,32.7160',
    priceRange: '$$',
    openingHoursSpecification: openingHours,
    areaServed: {
      '@type': 'City',
      name: 'Qena',
      containedInPlace: {
        '@type': 'Country',
        name: 'Egypt',
      },
    },
    sameAs: [
      'https://www.facebook.com/people/Dental-Touch/61577274846331/',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: String(homeData.reviews),
    },
    medicalSpecialty: 'Dentistry',
    description: isRTL
      ? 'Dental Touch في قنا، مصر - عيادة أسنان متميزة بقيادة د. عبدالرحمن أسامة'
      : 'Dental Touch in Qena, Egypt - premium dental clinic led by Dr. Abd Elrahman Osama',
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: homeData.clinicName,
    image: ogImage,
    '@id': `${siteUrl}/#localbusiness`,
    url: siteUrl,
    telephone: homeData.phone,
    email: homeData.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: isRTL ? homeData.addressAr : homeData.address,
      addressLocality: 'Qena',
      addressRegion: 'Qena',
      addressCountry: 'EG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '26.1551',
      longitude: '32.7160',
    },
    hasMap:
      'https://www.google.com/maps/dir/?api=1&destination=26.1551,32.7160',
    openingHoursSpecification: openingHours,
    areaServed: {
      '@type': 'City',
      name: 'Qena',
      containedInPlace: {
        '@type': 'Country',
        name: 'Egypt',
      },
    },
    sameAs: [
      'https://www.facebook.com/people/Dental-Touch/61577274846331/',
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: isRTL
      ? 'Dental Touch | عيادة أسنان متميزة قنا'
      : 'Dental Touch | Premium Dental Clinic Qena',
    description: isRTL
      ? 'Dental Touch في قنا، مصر تقدم طب الأسنان التجميلي، زراعة الأسنان، القشور، تبييض الأسنان، حشو العصب، والرعاية بدون ألم. احجز استشارة ابتسامتك اليوم.'
      : 'Dental Touch in Qena, Egypt offers cosmetic dentistry, dental implants, veneers, teeth whitening, root canal, and painless dental care. Book your smile consultation today.',
    url: siteUrl,
    inLanguage: isRTL ? 'ar' : 'en',
    lastReviewed: '2026-05-14',
    mainEntity: {
      '@id': `${siteUrl}/#dentist`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map((faq) => ({
      '@type': 'Question',
      name: isRTL ? faq.questionAr : faq.questionEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isRTL ? faq.answerAr : faq.answerEn,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}