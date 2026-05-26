'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Package,
  ShoppingCart,
  ClipboardList,
} from 'lucide-react'

const menus = [
  {
    title: 'Quản lý sản phẩm (Admin)',
    href: '/admin/products',
    icon: Package,
  },
  {
    title: 'Tạo đơn đặt hàng (User)',
    href: '/admin/create-order',
    icon: ShoppingCart,
  },
  {
    title: 'Xem đơn đặt hàng',
    href: '/admin/orders',
    icon: ClipboardList,
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-65 bg-white border-r border-gray-200 flex flex-col">
      <div className="px-6 py-8 border-b border-gray-100">
        <Image
          src="https://cms-images.7-eleven.vn/7_ELEVEN_LOGO_HORIZONTAL_015cd6bd09.png"
          alt="7 Eleven"
          width={180}
          height={60}
          priority
        />
      </div>

      <div className="p-4 flex flex-col gap-2">
        {menus.map((menu) => {
          const Icon = menu.icon

          const active = pathname === menu.href

          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                active
                  ? 'bg-[#00843D] text-white shadow-sm'
                  : 'text-gray-700 hover:bg-green-50/60 hover:text-[#00843D]'
              }`}
            >
              <Icon size={20} />
              <span>{menu.title}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  )
}