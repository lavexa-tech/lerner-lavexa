export async function submitProjectIntake(payload) {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

  if (!endpoint) {
    throw new Error(
      'Online enquiries are not configured yet. Please email hello@lavexa.dev instead.',
    )
  }

  let endpointUrl
  try {
    endpointUrl = new URL(endpoint)
  } catch {
    throw new Error('The enquiry service is misconfigured. Please email hello@lavexa.dev.')
  }

  if (
    (endpointUrl.protocol !== 'https:' &&
      !['localhost', '127.0.0.1', '[::1]'].includes(endpointUrl.hostname)) ||
    endpointUrl.username ||
    endpointUrl.password ||
    endpointUrl.search ||
    endpointUrl.hash
  ) {
    throw new Error('The enquiry service must use a secure HTTPS endpoint.')
  }

  const response = await fetch(endpointUrl, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    let data
    try {
      data = await response.json()
    } catch {
      data = null
    }

    throw new Error(
      (typeof data?.error === 'string' && data.error) ||
        'Unable to submit project specifications. Please try again or email hello@lavexa.dev.',
    )
  }

  return { ok: true }
}
