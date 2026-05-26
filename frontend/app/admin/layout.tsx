import { ReactNode } from 'react'
import Sidebar from '@/components/layout/Sidebar'

export default function AdminLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-[#f7f7f7]">
      <Sidebar />

      <main className="flex-1 p-6 overflow-auto">
        {children}
      </main>
    </div>
  )
}