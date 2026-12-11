import { getApiErrorMessage } from './apiError'
import { getCsrfToken } from './csrfService'

const API_URL = '/api/Projects'

export async function getProjects() {
  const response = await fetch(API_URL, {
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Projecten ophalen'))
  }

  return await response.json()
}

export async function getProjectById(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Project ophalen'))
  }

  return await response.json()
}

export async function createProject(project) {
  const token = await getCsrfToken()

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
    body: JSON.stringify(project),
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Project toevoegen'))
  }

  return await response.json()
}

export async function updateProject(id, project) {
  const token = await getCsrfToken()

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
    body: JSON.stringify(project),
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Project aanpassen'))
  }

  return true
}

export async function deleteProject(id) {
  const token = await getCsrfToken()

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      'X-CSRF-TOKEN': token,
    },
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Project verwijderen'))
  }

  return true
}
