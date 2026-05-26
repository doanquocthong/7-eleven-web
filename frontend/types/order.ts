export interface OrderItem {
  productId: number
  productName: string
  quantity: number
  price: number
  subtotal: number
}

export interface Order {
  id: number
  customerName: string
  customerPhone: string
  totalAmount: number
  status: string
  createdAt: string
  items?: OrderItem[]
}