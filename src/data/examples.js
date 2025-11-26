// Example pre-built apps for the gallery
export const exampleApps = [
    {
        id: 'ev-route-optimizer',
        name: 'EV Route Optimizer',
        description: 'Plan routes with charging station stops',
        featured: true,
        createdAt: '2024-01-15',
        code: `function EVRouteOptimizer() {
  const [route, setRoute] = React.useState({ start: '', end: '', stops: [] });
  const [chargingStations, setChargingStations] = React.useState([
    { name: 'Tesla Supercharger - Downtown', distance: 45, chargeTime: 20 },
    { name: 'ChargePoint - Highway Rest Stop', distance: 120, chargeTime: 30 },
    { name: 'Electrify America - Mall', distance: 180, chargeTime: 25 }
  ]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">⚡ EV Route Optimizer</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Plan Your Route</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Starting location"
            className="border rounded px-3 py-2"
            value={route.start}
            onChange={(e) => setRoute({...route, start: e.target.value})}
          />
          <input
            type="text"
            placeholder="Destination"
            className="border rounded px-3 py-2"
            value={route.end}
            onChange={(e) => setRoute({...route, end: e.target.value})}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Charging Stations on Route</h2>
        <div className="space-y-3">
          {chargingStations.map((station, idx) => (
            <div key={idx} className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
              <div>
                <h3 className="font-medium">{station.name}</h3>
                <p className="text-sm text-gray-600">{station.distance} miles from start</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-blue-600">{station.chargeTime} min</p>
                <p className="text-xs text-gray-500">charge time</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`
    },
    {
        id: 'ai-wedding-planner',
        name: 'AI Wedding Planner',
        description: 'Budget tracker and vendor manager',
        featured: true,
        createdAt: '2024-01-20',
        code: `function AIWeddingPlanner() {
  const [budget, setBudget] = React.useState(25000);
  const [expenses, setExpenses] = React.useState([
    { category: 'Venue', amount: 8000, paid: true },
    { category: 'Catering', amount: 6000, paid: false },
    { category: 'Photography', amount: 3000, paid: true },
    { category: 'Flowers', amount: 1500, paid: false }
  ]);

  const totalSpent = expenses.reduce((sum, exp) => sum + (exp.paid ? exp.amount : 0), 0);
  const totalPlanned = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = budget - totalPlanned;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-pink-600">💐 Wedding Planner</h1>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Total Budget</p>
          <p className="text-2xl font-bold text-gray-800">\${budget.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Spent</p>
          <p className="text-2xl font-bold text-pink-600">\${totalSpent.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Remaining</p>
          <p className="text-2xl font-bold text-green-600">\${remaining.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Expenses</h2>
        <div className="space-y-3">
          {expenses.map((expense, idx) => (
            <div key={idx} className="flex justify-between items-center p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <input type="checkbox" checked={expense.paid} className="w-5 h-5" readOnly />
                <span className={expense.paid ? 'line-through text-gray-500' : ''}>{expense.category}</span>
              </div>
              <span className="font-semibold">\${expense.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`
    },
    {
        id: 'job-tracker',
        name: 'Job Application Tracker',
        description: 'Track your job applications and interviews',
        featured: true,
        createdAt: '2024-01-25',
        code: `function JobTracker() {
  const [applications, setApplications] = React.useState([
    { company: 'Tech Corp', position: 'Senior PM', status: 'Interview', date: '2024-02-01' },
    { company: 'StartupXYZ', position: 'Product Manager', status: 'Applied', date: '2024-01-28' },
    { company: 'BigTech Inc', position: 'AI Product Lead', status: 'Offer', date: '2024-01-15' },
    { company: 'Innovation Labs', position: 'PM', status: 'Rejected', date: '2024-01-20' }
  ]);

  const statusColors = {
    'Applied': 'bg-blue-100 text-blue-800',
    'Interview': 'bg-yellow-100 text-yellow-800',
    'Offer': 'bg-green-100 text-green-800',
    'Rejected': 'bg-red-100 text-red-800'
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-indigo-600">💼 Job Application Tracker</h1>
      
      <div className="grid grid-cols-4 gap-4 mb-6">
        {['Applied', 'Interview', 'Offer', 'Rejected'].map(status => (
          <div key={status} className="bg-white rounded-lg shadow-md p-4 text-center">
            <p className="text-2xl font-bold">{applications.filter(a => a.status === status).length}</p>
            <p className="text-sm text-gray-600">{status}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {applications.map((app, idx) => (
              <tr key={idx}>
                <td className="px-6 py-4 font-medium">{app.company}</td>
                <td className="px-6 py-4">{app.position}</td>
                <td className="px-6 py-4">
                  <span className={\`px-2 py-1 rounded-full text-xs font-medium \${statusColors[app.status]}\`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{app.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`
    }
];
