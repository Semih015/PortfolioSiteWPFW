import { getApiErrorMessage } from './apiError'
import { getCsrfToken } from './csrfService'

const API_URL = '/api/Blogposts'

export async function getBlogposts() {
  const response = await fetch(API_URL, {
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Blogposts ophalen'))
  }

  return await response.json()
}

export async function getBlogpostById(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Blogpost ophalen'))
  }

  return await response.json()
}

export async function createBlogpost(blogpost) {
  const token = await getCsrfToken()

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
    body: JSON.stringify(blogpost),
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Blogpost toevoegen'))
  }

  return await response.json()
}

export async function updateBlogpost(id, blogpost) {
  const token = await getCsrfToken()

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
    body: JSON.stringify(blogpost),
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Blogpost aanpassen'))
  }

  return true
}

export async function deleteBlogpost(id) {
  const token = await getCsrfToken()

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Blogpost verwijderen'))
  }

  return true
}
