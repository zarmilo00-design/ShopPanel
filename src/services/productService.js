const BASE_URL = 'https://dummyjson.com'

async function handleResponse(response, notFoundMessage) {
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(notFoundMessage || 'Recurso no encontrado.')
    }
    throw new Error('Ocurrió un error al consultar la API.')
  }
  return response.json()
}

export async function getProducts() {
  let response
  try {
    response = await fetch(`${BASE_URL}/products?limit=30`)
  } catch {
    throw new Error('No se pudo conectar con el servidor de productos.')
  }
  const data = await handleResponse(response)
  return data.products || []
}

export async function getProductById(id) {
  let response
  try {
    response = await fetch(`${BASE_URL}/products/${id}`)
  } catch {
    throw new Error('No se pudo conectar con el servidor de productos.')
  }
  return handleResponse(response, 'El producto solicitado no existe.')
}

export async function searchProducts(term) {
  let response
  try {
    response = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(term)}`)
  } catch {
    throw new Error('No se pudo conectar con el servidor de productos.')
  }
  const data = await handleResponse(response)
  return data.products || []
}
