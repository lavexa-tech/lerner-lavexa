const configuredEndpoint = import.meta.env.VITE_INTERNSHIP_ENDPOINT?.trim() || ''

function getSecureEndpoint() {
  if (!configuredEndpoint) return null

  try {
    const endpoint = new URL(configuredEndpoint)
    if (
      endpoint.protocol === 'https:' ||
      (endpoint.protocol === 'http:' &&
        ['localhost', '127.0.0.1', '[::1]'].includes(endpoint.hostname))
    ) {
      if (endpoint.username || endpoint.password || endpoint.search || endpoint.hash) return null
      return endpoint.href
    }
  } catch {
    return null
  }

  return null
}

export const isInternshipServiceConfigured = Boolean(getSecureEndpoint())

export async function submitInternshipApplication(application) {
  const endpoint = getSecureEndpoint()
  if (!endpoint) {
    throw new Error('Online applications are not configured. Please contact LAVEXA directly.')
  }

  const body = new FormData()
  body.set('name', application.name)
  body.set('email', application.email)
  body.set('phone', application.phone)
  body.set('education', application.education)
  body.set('track', application.track)
  body.set('motivation', application.motivation)
  if (application.resume) body.set('resume', application.resume)

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
  })

  if (!response.ok) {
    throw new Error('The application could not be submitted. Please try again later.')
  }
}
