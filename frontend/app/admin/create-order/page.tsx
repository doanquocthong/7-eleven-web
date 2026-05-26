'use client'

import { useEffect, useMemo, useState } from 'react'

import { Product } from '@/types/product'

import { getProducts } from '@/services/product.service'
import { createOrder } from '@/services/order.service'

type CartItem = Product & {
  quantity: number
}

export default function OrderPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (error) {
        console.error(error)
      }
    }

    loadProducts()
  }, [])

  const addToCart = (product: Product) => {
    const existed = cart.find((item) => item.id === product.id)

    if (existed) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      )
      return
    }

    setCart([
      ...cart,
      {
        ...product,
        quantity: 1,
      },
    ])
  }

  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
  }, [cart])

  const handleOrder = async () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Tên khách hàng và Số điện thoại không được để trống!')
      return
    }

    if (cart.length === 0) {
      alert('Vui lòng chọn ít nhất một sản phẩm vào giỏ hàng!')
      return
    }

    try {
      await createOrder({
        customerName,
        customerPhone,
        items: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      })

      alert('Đặt hàng thành công!')

      setCart([])
      setCustomerName('')
      setCustomerPhone('')
    } catch (error) {
      console.error(error)
      alert('Đã có lỗi xảy ra khi đặt hàng.')
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f7f7f7]">
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-[#00843D] mb-6">
          Tạo Đơn Hàng
        </h1>

        <div className="grid grid-cols-3 gap-6">
          {/* Danh sách sản phẩm */}
          <div className="col-span-2 grid grid-cols-3 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <img
                    src={product.imageUrl}
                    className="w-full h-48 object-cover"
                    alt={product.name}
                  />

                  <div className="p-4 pb-0">
                    {/* Hỗ trợ hiển thị tối đa 2 dòng, tự động thêm dấu ... nếu tên quá dài */}
                    <h2 className="font-bold text-lg text-gray-800 line-clamp-2 min-h-[3.5rem]">
                      {product.name}
                    </h2>

                    <p className="text-[#00843D] font-bold text-lg mt-1">
                      {product.price.toLocaleString()} VND
                    </p>
                  </div>
                </div>

                {/* Phần footer của card chứa nút bấm */}
                <div className="p-4">
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-[#00843D] hover:bg-[#00662e] text-white py-3 rounded-xl transition-colors font-medium"
                  >
                    Thêm vào giỏ
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Chi tiết đơn hàng */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-fit sticky top-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              Thông Tin Đơn Hàng
            </h2>

            <input
              placeholder="Tên khách hàng"
              className="border rounded-xl px-4 py-3 w-full mb-3 focus:outline-none focus:border-[#00843D] focus:ring-1 focus:ring-[#00843D]"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />

            <input
              placeholder="Số điện thoại"
              className="border rounded-xl px-4 py-3 w-full mb-4 focus:outline-none focus:border-[#00843D] focus:ring-1 focus:ring-[#00843D]"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />

            {/* Danh sách các món đã chọn */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm text-gray-600 border-b border-gray-50 pb-2"
                >
                  <span className="font-medium text-gray-800">
                    {item.name} <span className="text-[#00843D]">x{item.quantity}</span>
                  </span>

                  <span className="font-semibold">
                    {(item.price * item.quantity).toLocaleString()} VND
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg text-gray-900">
              <span>Tổng cộng</span>
              <span className="text-[#00843D]">{total.toLocaleString()} VND</span>
            </div>

            <button
              onClick={handleOrder}
              className="w-full mt-5 bg-[#00843D] hover:bg-[#00662e] text-white py-3 rounded-xl font-semibold transition-colors shadow-sm"
            >
              Xác Nhận Đặt Hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}