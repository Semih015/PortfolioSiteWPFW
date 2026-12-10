
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProject } from '../services/projectService'

function CreateProject() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    titel: '',
    beschrijving: '',
    categorie: '',
    gitHubUrl: '',
    datum: new Date().toISOString().split('T')[0],
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
    setLoading(true)

    try {
      await createProject({
        ...formData,
        gitHubUrl: formData.gitHubUrl || null,
      })

      navigate('/projects')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <h1>Nieuw project toevoegen</h1>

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

        <button type="submit" disabled={loading}>
          {loading ? 'Project toevoegen...' : 'Project toevoegen'}
        </button>
      </form>
    </section>
  )
}

export default CreateProject
