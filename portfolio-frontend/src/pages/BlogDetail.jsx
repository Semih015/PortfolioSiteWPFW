
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  getBlogpostById,
  deleteBlogpost,
} from '../services/blogpostService'
import { useAuth } from '../context/AuthContext'

function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [blogpost, setBlogpost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { roles, loading: authLoading } = useAuth()

  const canManage =
    roles.includes('Editor') || roles.includes('Admin')

  useEffect(() => {
    let ignore = false

    async function loadBlogpost() {
      setLoading(true)
      setError('')
      setBlogpost(null)

      try {
        const data = await getBlogpostById(id)

        if (!ignore) {
          setBlogpost(data)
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

    loadBlogpost()

    return () => {
      ignore = true
    }
  }, [id])

  async function handleDelete() {
    const confirmed = window.confirm(
      'Weet je zeker dat je deze blogpost wilt verwijderen?'
    )

    if (!confirmed) return

    try {
      await deleteBlogpost(id)
      navigate('/blog')
    } catch (error) {
      setError(error.message)
    }
  }

  if (loading || authLoading) {
    return <p>Blogpost laden...</p>
  }

  if (error && !blogpost) {
    return (
      <section>
        <h1>Blogpost niet gevonden</h1>
        <p>{error}</p>
        <Link to="/blog">Terug naar blog</Link>
      </section>
    )
  }

  if (!blogpost) {
    return <p>Deze blogpost bestaat niet.</p>
  }

  return (
    <article>
      <h1>{blogpost.titel}</h1>

      <p>
        Publicatiedatum:{' '}
        {blogpost.publicatiedatum
          ? new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')
          : 'Nog niet bekend'}
      </p>

      <p>{blogpost.inhoud}</p>

      {error && <p role="alert">{error}</p>}

      {canManage && (
        <div>
          <p>
            <Link to={`/blog/${blogpost.id}/edit`}>
              Blogpost bewerken
            </Link>
          </p>

          <button onClick={handleDelete}>
            Blogpost verwijderen
          </button>
        </div>
      )}

      <p>
        <Link to="/blog">Terug naar blog</Link>
      </p>
    </article>
  )
}

export default BlogDetail
