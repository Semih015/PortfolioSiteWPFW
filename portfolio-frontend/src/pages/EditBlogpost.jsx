
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getBlogpostById,
  updateBlogpost,
} from '../services/blogpostService'

function EditBlogpost() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    titel: '',
    inhoud: '',
    publicatiedatum: '',
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadBlogpost() {
      try {
        const blogpost = await getBlogpostById(id)

        setFormData({
          titel: blogpost.titel || '',
          inhoud: blogpost.inhoud || '',
          publicatiedatum: blogpost.publicatiedatum
            ? blogpost.publicatiedatum.split('T')[0]
            : '',
        })
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadBlogpost()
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
      await updateBlogpost(id, {
        ...formData,
        publicatiedatum: formData.publicatiedatum || null,
      })

      navigate(`/blog/${id}`)
    } catch (error) {
      setError(error.message)
    }
  }

  if (loading) {
    return <p>Blogpost laden...</p>
  }

  if (error && !formData.titel) {
    return <p role="alert">Blogpost laden mislukt: {error}</p>
  }

  return (
    <section>
      <h1>Blogpost bewerken</h1>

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

        <button type="submit">
          Wijzigingen opslaan
        </button>
      </form>
    </section>
  )
}

export default EditBlogpost
