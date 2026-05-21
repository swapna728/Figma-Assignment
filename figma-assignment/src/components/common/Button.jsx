export default function Button({ children }) {
  return (
    <button className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded-figma-md transition gap-5">
      {children}
    </button>
  )
}