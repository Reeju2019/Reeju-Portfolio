import Document, { Head, Html, Main, NextScript } from "next/document";

// GitHub Pages serves the site under a prefix, which Next.js does not add to
// plain <link> addresses.
const SiteDocument = ({ __NEXT_DATA__ }) => (
  <Html lang="en">
    <Head>
      <meta name="theme-color" content="#0b1020" />
      <link rel="icon" href={`${__NEXT_DATA__.assetPrefix || ""}/icon.svg`} type="image/svg+xml" />
    </Head>
    <body>
      <Main />
      <NextScript />
    </body>
  </Html>
);

SiteDocument.getInitialProps = Document.getInitialProps;

export default SiteDocument;
