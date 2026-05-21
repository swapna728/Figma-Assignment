import {
  LayoutDashboard,
  Users,
  Settings,
  X,
} from 'lucide-react'

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 lg:hidden ${
          open ? 'block' : 'hidden'
        }`}
        onClick={() => setOpen(false)}
      />

      <aside
        className={`fixed lg:static z-50 top-0 left-0 h-full w-full bg-slate-900 text-white p-6 transform transition-transform duration-300 ${
          open
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-2xl font-bold">
            Figma UI
          </h1>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X />
          </button>
        </div>

        <nav className="mt-8 flex flex-row flex-wrap gap-4">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <LayoutDashboard size={20} />

            <span>Dashboard</span>
          </button>

          <button className="flex items-center gap-2 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition">
            <Users size={20} />

            <span>Users</span>
          </button>

          <button className="flex items-center gap-2 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition">
            <Settings size={20} />

            <span>Settings</span>
          </button>
        </nav>
      </aside>
    </>
  )
}