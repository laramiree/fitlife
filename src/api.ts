const baseUrl = 'https://6b1c528e7373e3cd83ec9c78.mockapi.io/'

export async function getRows(resource: 'recipes' | 'workouts', type = '') {
  const filter = type ? '?type=' + encodeURIComponent(type) : ''
  const response = await fetch(baseUrl + resource + filter)
  if (response.status === 404 && type) return []
  if (!response.ok) throw new Error('HTTP error ' + response.status)
  const rows = await response.json()
  if (!Array.isArray(rows)) throw new Error('Invalid data')
  return rows
}
