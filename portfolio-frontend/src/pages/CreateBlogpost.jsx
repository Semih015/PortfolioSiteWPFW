
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createBlogpost } from '../services/blogpostService'

function CreateBlogpost() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    titel: '',
    inhoud: '',
    publicatiedatum: new Date().toISOString().split('T')[0],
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
      await createBlogpost({
        ...formData,
        publicatiedatum: formData.publicatiedatum || null,
      })

      navigate('/blog')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <h1>Nieuwe blogpost toevoegen</h1>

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
          <label htmlFor="inhoud">Inhoud</label>
          <textarea
            id="inhoud"
            name="inhoud"
            value={formData.inhoud}
            onChange={handleChange}
            required
            maxLength={5000}
          />
        </div>

        <div>
          <label htmlFor="publicatiedatum">Publicatiedatum</label>
          <input
            id="publicatiedatum"
            name="publicatiedatum"
            type="date"
            value={formData.publicatiedatum}
            onChange={handleChange}
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Blogpost toevoegen...' : 'Blogpost toevoegen'}
        </button>
      </form>
    </section>
  )
}

export default CreateBlogpost
