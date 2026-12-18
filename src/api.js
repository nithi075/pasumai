
// Direct Backend URL (Render)
export const API = 'https://pasumai-wv6p.onrender.com'

const TOKEN_KEY = 'pasumai-admin-token'

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export const setToken = (t) => {
  try {
    t
      ? localStorage.setItem(TOKEN_KEY, t)
      : localStorage.removeItem(TOKEN_KEY)
  } catch {
    // ignore
  }
}

export async function api(path, { method = 'GET', body, form, auth = false } = {}) {
  const headers = {}

  if (auth) headers.Authorization = `Bearer ${getToken()}`
  if (body) headers['Content-Type'] = 'application/json'

  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: form || (body ? JSON.stringify(body) : undefined),
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`)
    err.status = res.status
    throw err
  }

  return data
}
