import api from './axios'

export const createOrder = async (payload: Record<string, unknown>) => {
  const response = await api.post('/orders', payload)
  return response.data
}

export const getOrders = async () => {
  const response = await api.get('/admin/orders')
  return response.data
}