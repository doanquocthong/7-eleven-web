import api from './axios'

export const getProducts = async () => {
  const response = await api.get('/products')
  return response.data
}

export const createProduct = async (payload: Record<string, unknown>) => {
  const response = await api.post('/admin/products', payload)
  return response.data
}

export const updateProduct = async (id: number, payload: Record<string, unknown>) => {
  const response = await api.put(`/admin/products/${id}`, payload)
  return response.data
}

export const deleteProduct = async (id: number) => {
  const response = await api.delete(`/admin/products/${id}`)
  return response.data
}