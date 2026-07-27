const BASE_URL = 'https://dummyjson.com'

export async function loginRequest(username, password) {
  let response
  try {
    response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor. Verifica tu conexión.')
  }

  if (!response.ok) {
    if (response.status === 400 || response.status === 401) {
      throw new Error('Usuario o contraseña incorrectos.')
    }
    throw new Error('Ocurrió un error al iniciar sesión. Intenta nuevamente.')
  }

  return response.json()
}
