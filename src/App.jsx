import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import NewInvoice from './pages/NewInvoice'
import Invoices from './pages/Invoices'
import InvoiceDetail from './pages/InvoiceDetail'
import Dashboard from './pages/Dashboard'
import { useInvoices } from './hooks/useInvoices'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedInvoice, setSelectedInvoice] = useState(null)

  const {
    invoices,
    loading,
    createInvoice,
    updateStatus,
    addReminder,
    deleteInvoice,
  } = useInvoices()

  const freshInvoice = selectedInvoice
    ? invoices.find(inv => inv.id === selectedInvoice.id)
    : null

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentPage === 'dashboard' && (
          <Dashboard
            invoices={invoices}
            loading={loading}
            setCurrentPage={setCurrentPage}
          />
        )}
        {currentPage === 'invoices' && (
          <Invoices
            invoices={invoices}
            loading={loading}
            updateStatus={updateStatus}
            deleteInvoice={deleteInvoice}
            setCurrentPage={setCurrentPage}
            setSelectedInvoice={setSelectedInvoice}
          />
        )}
        {currentPage === 'new-invoice' && (
          <NewInvoice
            createInvoice={createInvoice}
            setCurrentPage={setCurrentPage}
          />
        )}
        {currentPage === 'invoice-detail' && freshInvoice && (
          <InvoiceDetail
            invoice={freshInvoice}
            updateStatus={updateStatus}
            addReminder={addReminder}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>
    </div>
  )
}

export default App