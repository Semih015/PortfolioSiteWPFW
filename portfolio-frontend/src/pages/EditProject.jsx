
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getProjectById,
  updateProject,
} from '../services/projectService'

function EditProject() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    titel: '',
    beschrijving: '',
    categorie: '',
    gitHubUrl: '',
    datum: '',
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProject() {
      try {
        const project = await getProjectById(id)

        setFormData({
          titel: project.titel || '',
          beschrijving: project.beschrijving || '',
          categorie: project.categorie || '',
          gitHubUrl: project.gitHubUrl || '',
          datum: project.datum
            ? project.datum.split('T')[0]
            : '',
        })
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadProject()
  }, [id])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    try {
      await updateProject(id, {
        ...formData,
        gitHubUrl: formData.gitHubUrl || null,
      })

      navigate(`/projects/${id}`)
    } catch (error) {
      setError(error.message)
    }
  }

  if (loading) {
    return <p>Project laden...</p>
  }

  if (error && !formData.titel) {
    return <p role="alert">Project laden mislukt: {error}</p>
  }

  return (
    <section>
      <h1>Project bewerken</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="titel">Titel</label>
          <input
            id="titel"
            name="titel"
            value={formData.titel}
            onChange={handleChange}
            required
            maxLength={100}
          />
        </div>

        <div>
          <label htmlFor="beschrijving">Beschrijving</label>
          <textarea
            id="beschrijving"
            name="beschrijving"
            value={formData.beschrijving}
            onChange={handleChange}
            required
            maxLength={1000}
          />
        </div>

        <div>
          <label htmlFor="categorie">Categorie</label>
          <input
            id="categorie"
            name="categorie"
            value={formData.categorie}
            onChange={handleChange}
            required
            maxLength={50}
          />
        </div>

        <div>
          <label htmlFor="gitHubUrl">GitHub URL (optioneel)</label>
          <input
            id="gitHubUrl"
            name="gitHubUrl"
            type="url"
            value={formData.gitHubUrl}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="datum">Datum</label>
          <input
            id="datum"
            name="datum"
            type="date"
            value={formData.datum}
            onChange={handleChange}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit">
          Wijzigingen opslaan
        </button>
      </form>
    </section>
  )
}

export default EditProject
