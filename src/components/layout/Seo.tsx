import { Head } from 'vite-react-ssg'
import { SITE_URL } from '@/config/site'
import { company, featuredProject } from '@/data/projects'
import { variantUrl } from '@/lib/assets'

interface SeoProps {
  /** Page title without the site suffix. Omit on the home page. */
  title?: string
  description: string
  /** Site path, e.g. "/about" */
  path: string
  /** Public image path (e.g. a project hero); defaults to the featured project hero. */
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  jsonLd?: object | object[]
  noindex?: boolean
  /** Preload the LCP hero image (pass the same srcset/sizes as the <img>). */
  preloadImage?: { srcSet: string; sizes: string; type: string }
}

/** Per-page <head>: title, description, canonical, Open Graph / Twitter and JSON-LD. */
export default function Seo({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  jsonLd,
  noindex = false,
  preloadImage,
}: SeoProps) {
  const fullTitle = title
    ? `${title} | ${company.name}`
    : `${company.name} | ${company.tagline}`
  const canonical = `${SITE_URL}${path === '/' ? '' : path}` || SITE_URL
  const ogSource = image ?? featuredProject?.images.hero
  const ogImage = ogSource ? `${SITE_URL}${variantUrl(ogSource, 1200)}` : undefined
  const ld = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:site_name" content={company.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="en_IN" />
      {ogImage && <meta property="og:image" content={ogImage} />}
      {ogImage && imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      <meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      {preloadImage && (
        <link
          rel="preload"
          as="image"
          type={preloadImage.type}
          imageSrcSet={preloadImage.srcSet}
          imageSizes={preloadImage.sizes}
        />
      )}
      {ld.map((obj, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}
    </Head>
  )
}
