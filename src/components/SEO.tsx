import React from 'react';
import Head from 'next/head';

interface SEOProps {
  title: string;
  description?: string;
}

export default function SEO({ title, description }: SEOProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description ?? 'OmniPays decentralized exchange on Stellar/Soroban'} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />

      <meta property="og:title" content="OmniPays" />
      <meta property="og:description" content="OmniPays decentralized exchange on Stellar/Soroban" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="/favicon.ico" />
      <meta property="og:url" content="https://omnipays.xyz" />

      <meta name="twitter:image" content="/favicon.ico" />
    </Head>
  );
}
