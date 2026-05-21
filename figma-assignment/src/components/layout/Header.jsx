import { Menu } from 'lucide-react'

export default function Header({ setOpen }) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden"
        >
          <Menu />
        </button>

        <h2 className="text-xl font-semibold text-slate-900">
          Analytics
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>
  )
}