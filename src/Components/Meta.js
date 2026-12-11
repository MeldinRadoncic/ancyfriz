import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { ContactData } from '../AppData/Data';

// ============================================================================
// THE ONLY METADATA FILE.
// metaDefaults holds every default value for every page. A page that renders
// <Meta /> with no props inherits all of them. A page overrides only the values
// it passes in. Rules: title 50 to 60 characters, description 120 to 160.
// ============================================================================
export const metaDefaults = {
  siteName: 'Ancy Friz',
  siteUrl: 'https://www.ancyfriz.com',
  title: 'Ancy Friz – frizerski salon Sarajevo za žene i muškarce',
  description: 'Frizerski salon Ancy Friz u Sarajevu za žene i muškarce. Precizno šišanje, balayage i farbanje kose uz savjetovanje prije svake usluge. Zakažite termin.',
  keywords: 'frizerski salon sarajevo, šišanje sarajevo, muško šišanje, balayage sarajevo, farbanje kose sarajevo, Ancy Friz',
  author: 'Ancy Friz',
  language: 'bs',
  locale: 'bs_BA',
  themeColor: '#0F1117',
  favicon: '/favicon.ico',
  robots: { index: 'index', follow: 'follow' },
  ogType: 'business.business',
  ogImage: {
    src: '/images/share/ancy-friz-logo-1200x630.png',
    width: 1200,
    height: 630,
    alt: 'Ancy Friz – logo frizerskog salona u Sarajevu',
  },
  twitterCard: 'summary_large_image',
  verification: { google: '', bing: '' },
  rules: { titleMin: 50, titleMax: 60, descriptionMin: 120, descriptionMax: 160 },
};

const absoluteUrl = (path) => (path === '/' ? metaDefaults.siteUrl : `${metaDefaults.siteUrl}${path}`);

const checkLength = (label, value, min, max) => {
  if (value.length < min || value.length > max) {
    console.warn(`[Meta] ${label} has ${value.length} characters. It must be ${min} to ${max}.`);
  }
};

// Business structured data (JSON-LD). Rendered once for the whole site from App.js.
const businessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: metaDefaults.siteName,
  url: metaDefaults.siteUrl,
  image: absoluteUrl(metaDefaults.ogImage.src),
  description: metaDefaults.description,
  telephone: ContactData.phone,
  email: ContactData.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: ContactData.street,
    addressLocality: 'Sarajevo',
    addressRegion: 'Sarajevo Canton',
    postalCode: '71000',
    addressCountry: 'BA',
  },
  priceRange: '$$',
  sameAs: [ContactData.facebook, ContactData.instagram],
});

const Meta = ({
  title = metaDefaults.title,
  description = metaDefaults.description,
  keywords = metaDefaults.keywords,
  index = metaDefaults.robots.index,
  canonical = true, // App.js turns this off for its global Meta so a page's own Meta decides
  follow = metaDefaults.robots.follow,
  image = metaDefaults.ogImage,
  structuredData = true,
}) => {
  const { pathname } = useLocation();
  const url = absoluteUrl(pathname);
  const imageUrl = absoluteUrl(image.src);
  const { rules, verification } = metaDefaults;

  if (process.env.NODE_ENV !== 'production') {
    checkLength('Title', title, rules.titleMin, rules.titleMax);
    checkLength('Description', description, rules.descriptionMin, rules.descriptionMax);
  }

  return (
    <Helmet htmlAttributes={{ lang: metaDefaults.language }}>
      <title>{title}</title>
      <meta name='description' content={description} />
      <meta name='keywords' content={keywords} />
      <meta name='author' content={metaDefaults.author} />
      <meta name='robots' content={`${index}, ${follow}`} />
      <meta name='theme-color' content={metaDefaults.themeColor} />
      {canonical && index !== 'noindex' && <link rel='canonical' href={url} />}
      <link rel='icon' href={metaDefaults.favicon} />
      {verification.google && <meta name='google-site-verification' content={verification.google} />}
      {verification.bing && <meta name='msvalidate.01' content={verification.bing} />}

      <meta property='og:type' content={metaDefaults.ogType} />
      <meta property='og:site_name' content={metaDefaults.siteName} />
      <meta property='og:locale' content={metaDefaults.locale} />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:url' content={url} />
      <meta property='og:image' content={imageUrl} />
      <meta property='og:image:width' content={String(image.width)} />
      <meta property='og:image:height' content={String(image.height)} />
      <meta property='og:image:alt' content={image.alt} />

      <meta name='twitter:card' content={metaDefaults.twitterCard} />
      <meta name='twitter:title' content={title} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={imageUrl} />

      {structuredData && (
        <script type='application/ld+json'>{JSON.stringify(businessSchema())}</script>
      )}
    </Helmet>
  );
};

export default Meta;
