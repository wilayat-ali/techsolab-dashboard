export default function HistoryPage() {
    const historyData = [
      { id: 1, action: "Logged in", date: "2025-08-15 10:32 AM" },
      { id: 2, action: "Viewed Dashboard", date: "2025-08-15 10:35 AM" },
      { id: 3, action: "Updated Profile", date: "2025-08-15 11:00 AM" },
    ]
  
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">History</h1>
        <div className="bg-white shadow rounded-lg p-4">
          <ul className="space-y-3">
            {historyData.map((item) => (
              <li
                key={item.id}
                className="flex justify-between border-b pb-2 last:border-none"
              >
                <span>{item.action}</span>
                <span className="text-gray-500 text-sm">{item.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
  