export async function getApiErrorMessage(response, action) {
  if (response.status === 401) {
    return 'Je moet eerst inloggen om deze actie uit te voeren.'
  }

  if (response.status === 403) {
    return 'Je hebt geen toestemming om deze actie uit te voeren.'
  }

  const details = await response.text()

  return `${action} mislukt: ${response.status} ${details}`
}
