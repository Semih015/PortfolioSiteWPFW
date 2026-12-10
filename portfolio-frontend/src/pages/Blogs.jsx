
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBlogposts } from '../services/blogpostService'
import { useAuth } from '../context/AuthContext'

function Blog() {
  const [blogposts, setBlogposts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { roles, loading: authLoading } = useAuth()

  const canManage =
    roles.includes('Editor') || roles.includes('Admin')

  useEffect(() => {
    async function loadBlogposts() {
      try {
        const data = await getBlogposts()
        setBlogposts(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadBlogposts()
  }, [])

  if (loading || authLoading) {
    return <p>Blogposts laden...</p>
  }

  if (error) {
    return <p>Er is iets misgegaan: {error}</p>
  }

  return (
    <section>
      <h1>Mijn blog</h1>

      {canManage && (
        <Link to="/blog/create">Nieuwe blogpost toevoegen</Link>
      )}

      {blogposts.length === 0 ? (
        <p>Er zijn nog geen blogposts beschikbaar.</p>
      ) : (
        blogposts.map((blogpost) => (
          <article key={blogpost.id}>
            <h2>{blogpost.titel}</h2>

            <p>
              Publicatiedatum:{' '}
              {blogpost.publicatiedatum
                ? new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')
                : 'Nog niet bekend'}
            </p>

            <Link to={`/blog/${blogpost.id}`}>
              Lees blogpost
            </Link>
          </article>
        ))
      )}
    </section>
  )
}

export default Blog
