import { useState } from 'react'
import {
  Menu,
  X,
  LayoutDashboard,
  Users,
  Settings,
} from 'lucide-react'

export default function App() {
  const [open, setOpen] = useState(false)

  const cards = [
    {
      title: 'Total Revenue',
      value: '$24,500',
      change: '+12%',
    },
    {
      title: 'Users',
      value: '1,240',
      change: '+8%',
    },
    {
      title: 'Orders',
      value: '320',
      change: '-5%',
    },
  ]

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-full w-64 bg-slate-900 text-white p-6 transform transition-transform duration-300 ${
          open
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-bold">Figma UI</h1>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X />
          </button>
        </div>

        <nav className="space-y-4">
          <div className="flex items-center gap-3 bg-brand-500 p-3 rounded-figma-md">
            <LayoutDashboard />
            <span>Dashboard</span>
          </div>

          <div className="flex items-center gap-3 hover:bg-slate-800 p-3 rounded-figma-md transition cursor-pointer">
            <Users />
            <span>Users</span>
          </div>

          <div className="flex items-center gap-3 hover:bg-slate-800 p-3 rounded-figma-md transition cursor-pointer">
            <Settings />
            <span>Settings</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </button>

            <h2 className="text-2xl font-semibold text-slate-900">
              Analytics
            </h2>
          </div>

          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />
        </header>

        {/* Dashboard */}
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Dashboard
            </h1>

            <p className="text-slate-500">
              Welcome back to your analytics dashboard.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-slate-200 mb-8">
            <button className="pb-3 border-b-2 border-brand-500 text-brand-500 font-medium">
              Overview
            </button>

            <button className="pb-3 text-slate-500 hover:text-slate-900">
              Analytics
            </button>

            <button className="pb-3 text-slate-500 hover:text-slate-900">
              History
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {cards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-figma-lg p-6 shadow-sm border border-slate-200"
              >
                <p className="text-slate-500 mb-3">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold text-slate-900 mb-4">
                  {card.value}
                </h2>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  {card.change}
                </span>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="bg-white rounded-figma-lg shadow-sm border border-slate-200 mt-8 overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="text-xl font-semibold">
                Users Table
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-4">Name</th>
                    <th className="text-left p-4">Email</th>
                    <th className="text-left p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="p-4">John Doe</td>
                    <td className="p-4">john@example.com</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        Active
                      </span>
                    </td>
                  </tr>

                  <tr className="border-t border-slate-100">
                    <td className="p-4">Sarah Smith</td>
                    <td className="p-4">sarah@example.com</td>
                    <td className="p-4">
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                        Pending
                      </span>
                    </td>
                  </tr>

                  <tr className="border-t border-slate-100">
                    <td className="p-4">Mike Johnson</td>
                    <td className="p-4">mike@example.com</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        Active
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}