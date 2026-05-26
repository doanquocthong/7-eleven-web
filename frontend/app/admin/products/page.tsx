'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from '@/services/product.service'

import { Product } from '@/types/product'

import {
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react'

const initialForm = {
  name: '',
  description: '',
  price: 0,
  stock: 0,
  imageUrl: '',
}

export default function ProductManagementPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  
  // Trạng thái điều khiển ẩn/hiện Modal Form
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchProducts()
  }, [])

  const reloadProducts = async () => {
    const data = await getProducts()
    setProducts(data)
  }

  // Mở modal ở chế độ Thêm mới sản phẩm
  const handleOpenCreateModal = () => {
    setEditingId(null)
    setForm(initialForm)
    setIsModalOpen(true)
  }

  // Mở modal ở chế độ Chỉnh sửa sản phẩm
  const handleOpenEditModal = (product: Product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
    })
    setIsModalOpen(true)
  }

  // Đóng modal và dọn dẹp form dữ liệu thừa
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setForm(initialForm)
    setEditingId(null)
  }

  const handleSubmit = async () => {
    // 1. Kiểm tra các trường bắt buộc không được để trống
    if (!form.name.trim() || !form.imageUrl.trim()) {
      alert('Vui lòng nhập đầy đủ Tên sản phẩm và Đường dẫn ảnh!')
      return
    }

    // 2. Kiểm tra giá bán không được âm
    if (form.price < 0) {
      alert('Giá bán không được nhỏ hơn 0 VND!')
      return
    }

    // 3. Kiểm tra số lượng kho không được âm
    if (form.stock < 0) {
      alert('Số lượng kho không được nhỏ hơn 0!')
      return
    }

    try {
      if (editingId) {
        await updateProduct(editingId, {
          ...form,
          isActive: true,
        })
      } else {
        await createProduct(form)
      }

      // Đóng modal sau khi lưu thành công
      handleCloseModal()
      reloadProducts()
    } catch (error) {
      console.error(error)
      alert('Có lỗi xảy ra khi lưu sản phẩm!')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) return
    
    try {
      await deleteProduct(id)
      alert('Xóa sản phẩm thành công!')
      reloadProducts()
    } catch (error: unknown) {
      console.error('Lỗi khi xóa sản phẩm:', error)
      
      if (axios.isAxiosError(error) && error.response?.status === 500) {
        alert('Không thể xóa sản phẩm này! Sản phẩm hiện đang có trong các đơn đặt hàng của hệ thống.')
      } else {
        alert('Đã có lỗi xảy ra. Vui lòng thử lại sau!')
      }
    }
  }

  return (
    <div className="space-y-6 p-6">
      {/* KHU VỰC HEADER VÀ NÚT TẠO MỚI */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#00843D]">
            Quản Lý Sản Phẩm
          </h1>
          <p className="text-gray-500 mt-2">
            Quản lý danh sách sản phẩm cho hệ thống đặt hàng 7-Eleven.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="bg-[#00843D] hover:bg-[#00662e] text-white px-5 py-3 rounded-xl flex items-center gap-2 shadow-sm transition-colors font-medium"
        >
          <Plus size={18} />
          Thêm Sản Phẩm
        </button>
      </div>

      {/* DANH SÁCH BẢNG SẢN PHẨM */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-50/60 text-left">
            <tr>
              <th className="px-6 py-4 text-[#00843D]">Hình ảnh</th>
              <th className="text-[#00843D]">Tên sản phẩm</th>
              <th className="text-[#00843D]">Giá bán</th>
              <th className="text-[#00843D]">Kho hàng</th>
              <th className="text-[#00843D]">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-t border-gray-100 text-gray-700 hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4">
                  <img
                    src={product.imageUrl}
                    className="w-16 h-16 object-cover rounded-xl"
                    alt={product.name}
                  />
                </td>

                <td className="font-medium text-gray-900">{product.name}</td>

                <td>{product.price.toLocaleString()} VND</td>

                <td>{product.stock}</td>

                <td>
                  <div className="flex gap-2">
                    {/* Nút Sửa mở Modal */}
                    <button
                      onClick={() => handleOpenEditModal(product)}
                      className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* Nút Xóa */}
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* POPUP MODAL THÊM / SỬA SẢN PHẨM */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 w-full max-w-2xl mx-4 relative">
            
            {/* Nút X đóng nhanh góc phải */}
            <button 
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editingId ? '📝 Cập Nhật Sản Phẩm' : '✨ Thêm Sản Phẩm Mới'}
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-600">Tên sản phẩm</label>
                <input
                  placeholder="Nhập tên sản phẩm"
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:border-[#00843D] focus:ring-1 focus:ring-[#00843D]"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-600">Đường dẫn ảnh (URL)</label>
                <input
                  placeholder="Nhập URL hình ảnh"
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:border-[#00843D] focus:ring-1 focus:ring-[#00843D]"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-600">Giá bán (VND)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Nhập giá bán"
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:border-[#00843D] focus:ring-1 focus:ring-[#00843D]"
                  value={form.price || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      price: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-600">Số lượng kho</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Nhập số lượng kho"
                  className="border rounded-xl px-4 py-3 focus:outline-none focus:border-[#00843D] focus:ring-1 focus:ring-[#00843D]"
                  value={form.stock || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      stock: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 mt-4">
              <label className="text-sm font-semibold text-gray-600">Mô tả sản phẩm</label>
              <textarea
                placeholder="Nhập mô tả sản phẩm..."
                className="border rounded-xl px-4 py-3 w-full min-h-24 focus:outline-none focus:border-[#00843D] focus:ring-1 focus:ring-[#00843D]"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>

            {/* Các nút điều hướng cuối Modal */}
            <div className="mt-6 flex justify-end gap-3 border-t pt-4">
              <button
                onClick={handleCloseModal}
                className="px-5 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors font-medium"
              >
                Hủy bỏ
              </button>
              <button
                onClick={handleSubmit}
                className="bg-[#00843D] hover:bg-[#00662e] text-white px-6 py-3 rounded-xl transition-colors font-medium"
              >
                {editingId ? 'Lưu thay đổi' : 'Tạo sản phẩm'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}