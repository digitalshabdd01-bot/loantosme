import { API_BASE_URL } from '../../services/authApi'
export async function adminRequest(path, { method = 'GET', body, signal } = {}) {
  let response
  try {
    response = await fetch(API_BASE_URL + '/admin' + path, {
      method, credentials: 'include', cache: 'no-store', signal,
      ...(method !== 'GET' ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body ?? {}) } : {}),
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw Object.assign(new Error('Unable to connect to the server. Please try again later.'), { status: 0 })
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || !data?.success) throw Object.assign(new Error(data?.message || 'Request could not be completed.'), { status: response.status })
  return data
}
