import { getCsrfToken } from './csrfService'

const API_URL = '/api/Auth'

// ASP.NET Identity-fouten vertalen naar Nederlandse meldingen
function getRegistrationError(errors) {
  const messages = errors.map((error) => {
    switch (error.code) {
      case 'PasswordTooShort':
        return 'Je wachtwoord moet minimaal 8 tekens bevatten.'

      case 'PasswordRequiresDigit':
        return 'Je wachtwoord moet minimaal één cijfer bevatten.'

      case 'PasswordRequiresUpper':
        return 'Je wachtwoord moet minimaal één hoofdletter bevatten.'

      case 'PasswordRequiresLower':
        return 'Je wachtwoord moet minimaal één kleine letter bevatten.'

      case 'PasswordRequiresNonAlphanumeric':
        return 'Je wachtwoord moet minimaal één speciaal teken bevatten.'

      case 'DuplicateUserName':
        return 'Dit e-mailadres is al geregistreerd.'

      case 'InvalidEmail':
        return 'Vul een geldig e-mailadres in.'

      default:
        return error.description || 'Registreren mislukt.'
    }
  })

  return messages.join(' ')
}

// Een nieuw account registreren
export async function register(email, password) {
  const token = await getCsrfToken()

  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  })

  if (!response.ok) {
    const errors = await response.json().catch(() => null)

    if (Array.isArray(errors)) {
      throw new Error(getRegistrationError(errors))
    }

    throw new Error('Registreren mislukt. Controleer je gegevens.')
  }

  return await response.json()
}

// Inloggen met een bestaand account
export async function login(email, password) {
  const token = await getCsrfToken()

  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token,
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
  const token = await getCsrfToken()

  const response = await fetch(`${API_URL}/logout`, {
    method: 'POST',
    headers: {
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error('Uitloggen mislukt.')
  }

  return await response.json()
}
