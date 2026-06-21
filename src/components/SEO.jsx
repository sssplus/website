import React from 'react';
import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://primebrio.com';
const DEFAULT_IMAGE = `${BASE_URL}/og-image.jpg`;

const SEO = ({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  schema,
}) => {
  const fullTitle = title
    ? `${title} | Primebrio Industries`
    : 'Primebrio Industries – Wire Harness & Cable Assembly Manufacturer | Ahmedabad';
  const url = `${BASE_URL}${path}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'ManufacturingBusiness',
    name: 'Primebrio Industries Pvt Ltd',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    image: DEFAULT_IMAGE,
    description:
      'Precision wire harness and cable assembly manufacturer in Ahmedabad, India. IPC/WHMA-A-620 certified.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'GIDC Industrial Estate',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '382445',
      addressCountry: 'IN',
    },
    telephone: '+91-98765-43210',
    email: 'info@primebrio.com',
    sameAs: ['https://www.linkedin.com/company/primebrio'],
    areaServed: 'IN',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wire Harness & Cable Assembly Manufacturing',
    },
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name='description' content={description} />
      <link rel='canonical' href={url} />

      <meta property='og:type' content='website' />
      <meta property='og:url' content={url} />
      <meta property='og:title' content={fullTitle} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={image} />

      <meta name='twitter:card' content='summary_large_image' />
      <meta name='twitter:title' content={fullTitle} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={image} />

      <script type='application/ld+json'>
        {JSON.stringify(schema || orgSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;
