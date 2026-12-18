import { useEffect } from 'react'

export function PageMeta({ title, description, noIndex = false, type = 'website', jsonLd }) {
  useEffect(() => {
    if (title) document.title = title

    function setMeta(attribute, key, content) {
      if (!content) return
      let meta = document.querySelector(`meta[${attribute}="${key}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, key)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    }

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:site_name', 'LAVEXA')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'robots', noIndex ? 'noindex,follow' : 'index,follow')

    const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '')
    const imageUrl = import.meta.env.VITE_OG_IMAGE_URL
    const canonicalUrl = siteUrl ? new URL(window.location.pathname, `${siteUrl}/`).href : ''

    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', canonicalUrl)
      setMeta('property', 'og:url', canonicalUrl)
    }

    if (imageUrl) {
      setMeta('property', 'og:image', imageUrl)
      setMeta('property', 'og:image:alt', 'LAVEXA product engineering')
    }
    setMeta('name', 'twitter:card', imageUrl ? 'summary_large_image' : 'summary')

    let structuredDataScript = document.head.querySelector('#lavexa-jsonld')
    if (jsonLd) {
      if (!structuredDataScript) {
        structuredDataScript = document.createElement('script')
        structuredDataScript.id = 'lavexa-jsonld'
        structuredDataScript.type = 'application/ld+json'
        document.head.appendChild(structuredDataScript)
      }
      structuredDataScript.textContent = JSON.stringify(jsonLd).replace(/</g, '\\u003c')
    } else {
      structuredDataScript?.remove()
    }
  }, [title, description, noIndex, type, jsonLd])

  return null
}
