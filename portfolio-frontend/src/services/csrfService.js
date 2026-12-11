export async function getCsrfToken() {
  const response = await fetch('/api/Security/csrf', {
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error('Beveiligingstoken ophalen mislukt.')
  }

  const data = await response.json()
  return data.token
}
