
import { createContext, useContext, useEffect, useState } from 'react'
import {
  getCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Bij het openen van de website controleren of iemand is ingelogd
  useEffect(() => {
    async function checkUser() {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch (error) {
        console.error('Gebruiker controleren mislukt:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkUser()
  }, [])

  // Inloggen
  async function login(email, password) {
    await loginRequest(email, password)

    const currentUser = await getCurrentUser()
    setUser(currentUser)

    return currentUser
  }

  // Registreren
  async function register(email, password) {
    return await registerRequest(email, password)
  }

  // Uitloggen
  async function logout() {
    await logoutRequest()
    setUser(null)
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    roles: user?.roles || [],
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Deze functie gebruiken we om de authenticatiegegevens op te vragen
export function useAuth() {
  return useContext(AuthContext)
}
