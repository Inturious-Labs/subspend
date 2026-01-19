'use client'

import { useState } from 'react'
import { Subscription } from '@/types'
import { getLogoByKey } from '@/lib/logos'
import { createClient } from '@/lib/supabase'
import ServiceLogo from './ServiceLogo'

interface SubscriptionCardProps {
  subscription: Subscription
  onUpdate: () => void
}

export default function SubscriptionCard({ subscription, onUpdate }: SubscriptionCardProps) {
  const [editing, setEditing] = useState(false)
  const [amount, setAmount] = useState(subscription.amount.toString())
  const [loading, setLoading] = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  const logo = subscription.logo_key ? getLogoByKey(subscription.logo_key) : null
  const displayAmount = subscription.billing_cycle === 'yearly'
    ? (subscription.amount / 12).toFixed(2)
    : subscription.amount.toFixed(2)

  const handleSave = async () => {
    setLoading(true)
    const supabase = createClient()
    await supabase
      .from('subscriptions')
      .update({ amount: parseFloat(amount), updated_at: new Date().toISOString() })
      .eq('id', subscription.id)
    setEditing(false)
    setLoading(false)
    onUpdate()
  }

  const handleDelete = async () => {
    setLoading(true)
    const supabase = createClient()
    await supabase.from('subscriptions').delete().eq('id', subscription.id)
    setLoading(false)
    onUpdate()
  }

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200 flex items-center gap-4">
      <div className="shrink-0">
        <ServiceLogo logo={logo} name={subscription.service_name} size="lg" />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-gray-900 truncate">{subscription.service_name}</h3>
        <p className="text-sm text-gray-500">
          {subscription.billing_cycle === 'yearly' ? 'Yearly' : 'Monthly'}
        </p>
      </div>

      {editing ? (
        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-24 pl-6 pr-2 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={loading}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
          <button
            onClick={() => { setEditing(false); setAmount(subscription.amount.toString()) }}
            className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : showDelete ? (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Delete?</span>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
          <button
            onClick={() => setShowDelete(false)}
            className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900">${displayAmount}</span>
          <span className="text-sm text-gray-400">/mo</span>
          <button
            onClick={() => setEditing(true)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition ml-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <button
            onClick={() => setShowDelete(true)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
