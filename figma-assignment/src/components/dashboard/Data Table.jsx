<div className="overflow-x-auto p-4">
  <table className="w-full border border-black">
    <thead>
      <tr className="bg-gray-100">
        <th className="border-2 border-black px-6 py-4 text-left">
          Name
        </th>

        <th className="border-2 border-black px-6 py-4 text-left">
          Email
        </th>

        <th className="border-2 border-black px-6 py-4 text-left">
          Status
        </th>
      </tr>
    </thead>

    <tbody>
      {data.map((user) => (
        <tr key={user.id}>
          <td className="border-2 border-black px-6 py-4">
            {user.name}
          </td>

          <td className="border-2 border-black px-6 py-4">
            {user.email}
          </td>

          <td className="border-2 border-black px-6 py-4">
            <span
              className={`px-3 py-1 rounded-full text-sm ${
                user.status === 'Active'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}
            >
              {user.status}
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>