import Head from "next/head";

import { profile } from "../data/portfolioData";

const socialImage = `${profile.siteUrl}/og-portfolio.png`;

// `path` is the route without the site prefix, for example "/work".
const SiteHead = ({ title, description, path = "", children }) => {
  const fullTitle = title
    ? `${title} | ${profile.name}`
    : `${profile.name} | Data & Automation`;
  const canonicalUrl = `${profile.siteUrl}${path}/`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content={`${profile.name}. Data that explains. Automation that moves.`}
      />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={canonicalUrl} />
      {children}
    </Head>
  );
};

export default SiteHead;
