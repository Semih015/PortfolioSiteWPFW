
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, loading, logout, roles } = useAuth()

  async function handleLogout() {
    try {
      await logout()
    } catch (error) {
      console.error('Uitloggen mislukt:', error)
    }
  }

  const isEditor = roles.includes('Editor') || roles.includes('Admin')

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/projects">Projecten</Link>
      <Link to="/blog">Blog</Link>

      {!loading && (
        <>
          {!user ? (
            <>
              <Link to="/login">Inloggen</Link>
              <Link to="/register">Registreren</Link>
            </>
          ) : (
            <>
              <span>Ingelogd als: {user.email}</span>

              {isEditor && (
                <span>Beheerder</span>
              )}

              <button onClick={handleLogout}>
                Uitloggen
              </button>
            </>
          )}
        </>
      )}
    </nav>
  )
}

export default Navbar
