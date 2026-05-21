export default function AnalyticsCard({
  title,
  value,
  change,
  changeType,
}) {
  const isPositive = changeType === 'positive'

  return (
    <div className="bg-white rounded-figma-lg p-6 shadow-sm border border-slate-200 hover:shadow-md transition">
      <p className="text-slate-500 text-sm mb-3">
        {title}
      </p>

      <h2 className="text-3xl font-bold text-slate-900 mb-3">
        {value}
      </h2>

      <span
        className={`text-sm px-3 py-1 rounded-full font-medium ${
          isPositive
            ? 'bg-green-100 text-green-700'
            : 'bg-red-100 text-red-700'
        }`}
      >
        {isPositive ? '+' : '-'}
        {change}%
      </span>
    </div>
  )
}