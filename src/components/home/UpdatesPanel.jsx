export default function UpdatesPanel() {
  return (
    <div className="space-y-6">
      
      {/* Updates */}
      <div className="bg-yellow-100 p-4 rounded shadow">
        <h3 className="font-bold mb-2 underline">Latest Updates</h3>
        <ul className="text-sm space-y-2">
          <li>📢 New batch Admission going on</li>
          <li>📝 Test series are conducting every week.</li>
          <li>🎓 Scholarship exam announced</li>
        </ul>
      </div>

      {/* Advertisement Space */}
      <div className="bg-gray-200 p-6 rounded text-center">
        Advertisement Space
      </div>

      {/* Updates */}
      <div className="bg-green-100 p-4 rounded shadow">
        <h3 className="font-bold mb-2 underline">Upcoming Updates</h3>
        <ul className="text-sm space-y-2">
          <li>📢 New batch starting from April 10</li>
          <li>📝 Updated Test series will be coming.</li>
          <li>🎓 Scholarship Tips</li>
        </ul>
      </div>

    </div>
  );
}