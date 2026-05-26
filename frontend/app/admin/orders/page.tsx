'use client'

import { useEffect, useState } from 'react'
import { getOrders } from '@/services/order.service'
import { Order } from '@/types/order'

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders()
        setOrders(data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchOrders()
  }, [])

  return (
    <div className="p-6">
      {/* TIÊU ĐỀ TRANG */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#00843D]">
          Quản Lý Đơn Hàng
        </h1>

        <p className="text-gray-500 mt-2">
          Xem danh sách tất cả các đơn hàng từ khách hàng.
        </p>
      </div>

      {/* BẢNG DANH SÁCH ĐƠN HÀNG */}
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
        <table className="w-full">
          <thead className="bg-green-50/60">
            <tr>
              <th className="px-6 py-4 text-left text-[#00843D]">Mã Đơn Hàng</th>
              <th className="text-left text-[#00843D]">Khách Hàng</th>
              <th className="text-left text-[#00843D]">Số Điện Thoại</th>
              <th className="text-left text-[#00843D]">Tổng Tiền</th>
              <th className="text-left text-[#00843D]">Trạng Thái</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t border-gray-100 text-gray-700 hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4 font-semibold text-gray-900">
                  #{order.id}
                </td>

                <td className="font-medium">{order.customerName}</td>

                <td>{order.customerPhone}</td>

                <td className="font-semibold text-gray-900">
                  {order.totalAmount.toLocaleString()} VND
                </td>

                <td>
                  <span className="bg-green-100 text-[#00843D] px-3 py-1 rounded-full text-sm font-medium inline-block">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}