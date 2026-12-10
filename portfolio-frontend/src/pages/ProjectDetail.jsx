
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  getProjectById,
  deleteProject,
} from '../services/projectService'
import { useAuth } from '../context/AuthContext'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { roles, loading: authLoading } = useAuth()

  const canManage =
    roles.includes('Editor') || roles.includes('Admin')

  useEffect(() => {
    let ignore = false

    async function loadProject() {
      setLoading(true)
      setError('')
      setProject(null)

      try {
        const data = await getProjectById(id)

        if (!ignore) {
          setProject(data)
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadProject()

    return () => {
      ignore = true
    }
  }, [id])

  async function handleDelete() {
    const confirmed = window.confirm(
      'Weet je zeker dat je dit project wilt verwijderen?'
    )

    if (!confirmed) {
      return
    }

    try {
      await deleteProject(id)
      navigate('/projects')
    } catch (error) {
      setError(error.message)
    }
  }

  if (loading || authLoading) {
    return <p>Project laden...</p>
  }

  if (error && !project) {
    return (
      <section>
        <h1>Project niet gevonden</h1>
        <p>{error}</p>
        <Link to="/projects">Terug naar projecten</Link>
      </section>
    )
  }

  if (!project) {
    return <p>Dit project bestaat niet.</p>
  }

  return (
    <article>
      <h1>{project.titel}</h1>
      <p>{project.beschrijving}</p>
      <p>Categorie: {project.categorie}</p>

      <p>
        Datum: {new Date(project.datum).toLocaleDateString('nl-NL')}
      </p>

      {project.gitHubUrl && (
        <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
          Bekijk op GitHub
        </a>
      )}

      {canManage && (
        <div>
          <p>
            <Link to={`/projects/${project.id}/edit`}>
              Project bewerken
            </Link>
          </p>

          <button onClick={handleDelete}>
            Project verwijderen
          </button>
        </div>
      )}

      <p>
        <Link to="/projects">Terug naar projecten</Link>
      </p>
    </article>
  )
}

export default ProjectDetail
