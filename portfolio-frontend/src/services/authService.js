
const API_URL = '/api/Auth'

// Een nieuw account registreren
export async function register(email, password) {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || 'Registreren mislukt.')
  }

  return await response.json()
}

// Inloggen met een bestaand account
export async function login(email, password) {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || 'Inloggen mislukt.')
  }

  return await response.json()
}

// Controleren of er een gebruiker is ingelogd
export async function getCurrentUser() {
  const response = await fetch(`${API_URL}/me`, {
    credentials: 'include',
  })

  if (response.status === 401) {
    return null
  }

  if (!response.ok) {
    throw new Error('Gebruiker controleren mislukt.')
  }

  return await response.json()
}

// Uitloggen
export async function logout() {
  const response = await fetch(`${API_URL}/logout`, {
    method: 'POST',
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error('Uitloggen mislukt.')
  }

  return await response.json()
}
