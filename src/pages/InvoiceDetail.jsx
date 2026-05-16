import { useState } from 'react'
import emailjs from 'emailjs-com'
import toast from 'react-hot-toast'

// ─── STATUS BADGE ─────────────────────────────────────────────
function StatusBadge({ status }) {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
  }
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

// ─── MAIN COMPONENT ───────────────────────────────────────────
function InvoiceDetail({ invoice, updateStatus, addReminder, setCurrentPage }) {
  const [sending, setSending] = useState(false)
  const [confirmSend, setConfirmSend] = useState(false)

  // ─── SEND REMINDER EMAIL ──────────────────────────────────
  async function handleSendReminder() {
    setSending(true)

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          client_name: invoice.client_name,
          client_email: invoice.client_email,
          amount: invoice.amount.toLocaleString(),
          due_date: invoice.due_date,
          description: invoice.description || 'N/A',
          business_name: 'PayTrack',
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      await addReminder(invoice.id, 'Payment reminder email sent')
      toast.success('Reminder email sent!')
      setConfirmSend(false)
    } catch (err) {
      toast.error('Failed to send email')
      console.error(err)
    }

    setSending(false)
  }

  return (
    <div className="max-w-2xl mx-auto">

      {/* Back Button */}
      <button
        onClick={() => setCurrentPage('invoices')}
        className="text-sm text-blue-600 hover:underline mb-4 flex items-center gap-1"
      >
        ← Back to Invoices
      </button>

      {/* Invoice Card */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-4">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{invoice.client_name}</h2>
            <p className="text-gray-500 text-sm">{invoice.client_email}</p>
          </div>
          <StatusBadge status={invoice.status} />
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-400 mb-1">Amount Due</p>
            <p className="text-xl font-bold text-gray-800">₹{invoice.amount.toLocaleString()}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-400 mb-1">Due Date</p>
            <p className="text-xl font-bold text-gray-800">{invoice.due_date}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 col-span-2">
            <p className="text-xs text-gray-400 mb-1">Description</p>
            <p className="text-sm text-gray-700">{invoice.description || '—'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 col-span-2">
            <p className="text-xs text-gray-400 mb-1">Created At</p>
            <p className="text-sm text-gray-700">
              {new Date(invoice.created_at).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'long', year: 'numeric'
              })}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          {invoice.status !== 'paid' && (
            <button
              onClick={() => updateStatus(invoice.id, 'paid')}
              className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              ✅ Mark as Paid
            </button>
          )}
          {invoice.status === 'paid' && (
            <button
              onClick={() => updateStatus(invoice.id, 'pending')}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-600 transition-colors"
            >
              ↩ Mark as Pending
            </button>
          )}
          {invoice.status !== 'paid' && !confirmSend && (
            <button
              onClick={() => setConfirmSend(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              📨 Send Reminder
            </button>
          )}

          {/* Confirm Send */}
          {confirmSend && (
            <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
              <p className="text-sm text-blue-700">Send reminder to {invoice.client_email}?</p>
              <button
                onClick={handleSendReminder}
                disabled={sending}
                className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium hover:bg-blue-700 disabled:opacity-50"
              >
                {sending ? 'Sending...' : 'Yes, Send'}
              </button>
              <button
                onClick={() => setConfirmSend(false)}
                className="text-gray-500 px-3 py-1 rounded text-xs hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Reminder History */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-700 mb-4">
          Reminder History
          {invoice.reminders?.length > 0 && (
            <span className="ml-2 bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">
              {invoice.reminders.length}
            </span>
          )}
        </h3>

        {/* Empty State */}
        {!invoice.reminders?.length && (
          <p className="text-sm text-gray-400 text-center py-6">
            No reminders sent yet
          </p>
        )}

        {/* Reminder List */}
        <div className="flex flex-col gap-3">
          {[...(invoice.reminders || [])].reverse().map((reminder, index) => (
            <div key={index} className="flex items-start gap-3 text-sm">
              <span className="text-blue-400 mt-0.5">📨</span>
              <div>
                <p className="text-gray-700">{reminder.note}</p>
                <p className="text-xs text-gray-400">
                  {new Date(reminder.sentAt).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default InvoiceDetail