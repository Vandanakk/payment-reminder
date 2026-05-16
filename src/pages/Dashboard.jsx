import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

// ─── STAT CARD ────────────────────────────────────────────────
function StatCard({ label, value, sub, color }) {
  const colors = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    red: 'bg-red-50 border-red-200 text-red-700',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-700',
  }
  return (
    <div className={`border rounded-xl p-5 ${colors[color]}`}>
      <p className="text-sm font-medium opacity-70 mb-1">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
      {sub && <p className="text-xs opacity-60 mt-1">{sub}</p>}
    </div>
  )
}

// ─── MAIN COMPONENT ───────────────────────────────────────────
function Dashboard({ invoices, loading, setCurrentPage }) {

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-400 text-sm">Loading dashboard...</p>
      </div>
    )
  }

  // ─── COMPUTE STATS ──────────────────────────────────────
  const total = invoices.length
  const paid = invoices.filter(inv => inv.status === 'paid')
  const unpaid = invoices.filter(inv => inv.status !== 'paid')
  const overdue = invoices.filter(inv => inv.status === 'overdue')

  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const unpaidAmount = unpaid.reduce((sum, inv) => sum + inv.amount, 0)
  const paidAmount = paid.reduce((sum, inv) => sum + inv.amount, 0)

  // ─── CHART DATA ─────────────────────────────────────────
  const chartData = [
    { name: 'Paid', value: paidAmount },
    { name: 'Unpaid', value: unpaidAmount },
  ].filter(d => d.value > 0)

  const COLORS = ['#16a34a', '#dc2626']

  // ─── RECENT INVOICES ────────────────────────────────────
  const recent = [...invoices]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5)

  const statusStyles = {
    pending: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
  }

  // ─── EMPTY STATE ────────────────────────────────────────
  if (total === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-5xl mb-4">📋</p>
        <p className="text-lg font-medium text-gray-600 mb-2">No invoices yet</p>
        <p className="text-sm mb-6">Create your first invoice to see your dashboard</p>
        <button
          onClick={() => setCurrentPage('new-invoice')}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Create Invoice
        </button>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Invoices"
          value={total}
          sub={`₹${totalAmount.toLocaleString()} total`}
          color="blue"
        />
        <StatCard
          label="Unpaid"
          value={unpaid.length}
          sub={`₹${unpaidAmount.toLocaleString()} pending`}
          color="yellow"
        />
        <StatCard
          label="Overdue"
          value={overdue.length}
          sub={overdue.length > 0 ? 'Needs attention' : 'All good!'}
          color="red"
        />
        <StatCard
          label="Paid"
          value={paid.length}
          sub={`₹${paidAmount.toLocaleString()} collected`}
          color="green"
        />
      </div>

      {/* Chart + Recent */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Pie Chart */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-4">Paid vs Unpaid</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`₹${value.toLocaleString()}`, '']}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400 text-center py-10">Not enough data</p>
          )}
        </div>

        {/* Recent Invoices */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-4">Recent Invoices</h3>
          <div className="flex flex-col gap-3">
            {recent.map(inv => (
              <div key={inv.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-gray-800">{inv.client_name}</p>
                  <p className="text-xs text-gray-400">₹{inv.amount.toLocaleString()}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusStyles[inv.status]}`}>
                  {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard