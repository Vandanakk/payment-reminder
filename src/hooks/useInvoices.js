import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import toast from 'react-hot-toast'

export function useInvoices() {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)

  // ─── LOAD ALL INVOICES ───────────────────────────────────────
  async function fetchInvoices() {
    setLoading(true)
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to load invoices')
    } else {
      // Auto-mark overdue invoices
      const today = new Date().toISOString().split('T')[0]
      const updated = data.map(inv => {
        if (inv.status === 'pending' && inv.due_date < today) {
          return { ...inv, status: 'overdue' }
        }
        return inv
      })
      setInvoices(updated)
    }
    setLoading(false)
  }

  // ─── CREATE INVOICE ──────────────────────────────────────────
  async function createInvoice(formData) {
    const { data, error } = await supabase
      .from('invoices')
      .insert([formData])
      .select()

    if (error) {
      toast.error('Failed to create invoice')
      return false
    } else {
      setInvoices(prev => [data[0], ...prev])
      toast.success('Invoice created!')
      return true
    }
  }

  // ─── UPDATE STATUS ───────────────────────────────────────────
  async function updateStatus(id, status) {
    const { error } = await supabase
      .from('invoices')
      .update({ status })
      .eq('id', id)

    if (error) {
      toast.error('Failed to update status')
    } else {
      setInvoices(prev =>
        prev.map(inv => inv.id === id ? { ...inv, status } : inv)
      )
      toast.success('Status updated to ' + status)
    }
  }

  // ─── SEND REMINDER ───────────────────────────────────────────
  async function addReminder(id, note) {
    const invoice = invoices.find(inv => inv.id === id)
    const newReminder = { sentAt: new Date().toISOString(), note }
    const updatedReminders = [...(invoice.reminders || []), newReminder]

    const { error } = await supabase
      .from('invoices')
      .update({ reminders: updatedReminders })
      .eq('id', id)

    if (error) {
      toast.error('Failed to log reminder')
    } else {
      setInvoices(prev =>
        prev.map(inv =>
          inv.id === id ? { ...inv, reminders: updatedReminders } : inv
        )
      )
    }
  }

  // ─── DELETE INVOICE ──────────────────────────────────────────
  async function deleteInvoice(id) {
    const { error } = await supabase
      .from('invoices')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('Failed to delete invoice')
    } else {
      setInvoices(prev => prev.filter(inv => inv.id !== id))
      toast.success('Invoice deleted')
    }
  }

  useEffect(() => {
    fetchInvoices()
  }, [])

  return {
    invoices,
    loading,
    createInvoice,
    updateStatus,
    addReminder,
    deleteInvoice,
    fetchInvoices,
  }
}