import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

export default function LayoutWrapper({ children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar open={open} setOpen={setOpen} />

      <div className="flex-1 flex flex-col">
        <Header setOpen={setOpen} />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}