import { useState } from 'react'

// ─── STATUS BADGE ────────────────────────────────────────────
function StatusBadge({ status }) {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
  }

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

// ─── MAIN COMPONENT ──────────────────────────────────────────
function Invoices({ invoices, loading, updateStatus, deleteInvoice, setCurrentPage, setSelectedInvoice }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // ─── FILTER LOGIC ─────────────────────────────────────────
  const filtered = invoices.filter(inv => {
    const matchesSearch =
      inv.client_name.toLowerCase().includes(search.toLowerCase()) ||
      inv.client_email.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || inv.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // ─── LOADING STATE ────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-400 text-sm">Loading invoices...</p>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Invoices</h2>
        <button
          onClick={() => setCurrentPage('new-invoice')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + New Invoice
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-sm">No invoices found</p>
        </div>
      )}

      {/* Invoice Cards */}
      <div className="flex flex-col gap-3">
        {filtered.map(inv => (
          <div
            key={inv.id}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-gray-800">{inv.client_name}</p>
                <p className="text-sm text-gray-500">{inv.client_email}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800">₹{inv.amount.toLocaleString()}</p>
                <p className="text-xs text-gray-400">Due: {inv.due_date}</p>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <StatusBadge status={inv.status} />
                {inv.reminders?.length > 0 && (
                  <span className="text-xs text-gray-400">
                    📨 {inv.reminders.length} reminder{inv.reminders.length > 1 ? 's' : ''} sent
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedInvoice(inv)
                    setCurrentPage('invoice-detail')
                  }}
                  className="text-xs px-3 py-1 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                >
                  View
                </button>
                {inv.status !== 'paid' && (
                  <button
                    onClick={() => updateStatus(inv.id, 'paid')}
                    className="text-xs px-3 py-1 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                  >
                    Mark Paid
                  </button>
                )}
                <button
                  onClick={() => {
                    if (confirm(`Delete invoice for ${inv.client_name}?`)) {
                      deleteInvoice(inv.id)
                    }
                  }}
                  className="text-xs px-3 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Description */}
            {inv.description && (
              <p className="text-xs text-gray-400 mt-2">{inv.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Invoices