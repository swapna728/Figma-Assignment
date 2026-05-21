export default function Tabs({ activeTab, onTabChange }) {
  const tabs = ['overview', 'analytics', 'history']

  return (
    <div className="flex border-b border-slate-200">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-5 py-3 capitalize border-b-2 transition ${
            activeTab === tab
              ? 'border-brand-500 text-brand-500'
              : 'border-transparent text-slate-500'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}