
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProjects } from '../services/projectService'
import { useAuth } from '../context/AuthContext'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { roles, loading: authLoading } = useAuth()

  const canManage =
    roles.includes('Editor') || roles.includes('Admin')

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects()
        setProjects(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  if (loading || authLoading) {
    return <p>Projecten laden...</p>
  }

  if (error) {
    return <p>Er is iets misgegaan: {error}</p>
  }

  return (
    <section>
      <h1>Mijn projecten</h1>

      {canManage && (
        <Link to="/projects/create">
          Nieuw project toevoegen
        </Link>
      )}

      {projects.length === 0 ? (
        <p>Er zijn nog geen projecten beschikbaar.</p>
      ) : (
        projects.map((project) => (
          <article key={project.id}>
            <h2>{project.titel}</h2>
            <p>{project.beschrijving}</p>
            <p>Categorie: {project.categorie}</p>

            <Link to={`/projects/${project.id}`}>
              Bekijk project
            </Link>
          </article>
        ))
      )}
    </section>
  )
}

export default Projects
