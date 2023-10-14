import React from 'react'
import { useStaticQuery, graphql } from 'gatsby'

function SEO({ description, lang = `en`, meta = [], keywords = [], title }) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
          }
        }
      }
    `
  )

  const metaDescription = description || site.siteMetadata.description

  return (
    <Head>
      <html lang={lang} />
      <title>{title}</title>
      <meta name="description" content={metaDescription} />
      <meta name="og:title" content={title} />
      <meta name="og:description" content={metaDescription} />
      <meta name="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content={site.siteMetadata.author} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(`, `)} />}
      {meta.map((m) => (
        <meta key={m.name} name={m.name} content={m.content} />
      ))}
    </Head>
  )
}

export default SEO
