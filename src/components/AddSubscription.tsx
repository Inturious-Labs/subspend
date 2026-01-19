'use client'

import { useState } from 'react'
import { Logo } from '@/types'
import LogoPicker from './LogoPicker'
import ServiceLogo from './ServiceLogo'
import { createClient } from '@/lib/supabase'

interface AddSubscriptionProps {
  onAdd: () => void
  onClose: () => void
}

export default function AddSubscription({ onAdd, onClose }: AddSubscriptionProps) {
  const [step, setStep] = useState<'pick' | 'amount'>('pick')
  const [selectedLogo, setSelectedLogo] = useState<Logo | null>(null)
  const [serviceName, setServiceName] = useState('')
  const [amount, setAmount] = useState('')
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleLogoSelect = (logo: Logo) => {
    setSelectedLogo(logo)
    setServiceName(logo.key === 'custom' ? '' : logo.name)
    setStep('amount')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedLogo || !amount) return

    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('You must be logged in')
      setLoading(false)
      return
    }

    const { error: insertError } = await supabase.from('subscriptions').insert({
      user_id: user.id,
      service_name: serviceName || selectedLogo.name,
      logo_key: selectedLogo.key === 'custom' ? null : selectedLogo.key,
      amount: parseFloat(amount),
      billing_cycle: billingCycle,
    })

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
      return
    }

    onAdd()
    onClose()
  }

  if (step === 'pick') {
    return <LogoPicker onSelect={handleLogoSelect} onClose={onClose} />
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setStep('pick')}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <ServiceLogo logo={selectedLogo} name={serviceName || selectedLogo?.name || '?'} size="lg" />
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedLogo?.key === 'custom' ? 'Custom service' : selectedLogo?.name}
            </h2>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {selectedLogo?.key === 'custom' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Service name
              </label>
              <input
                type="text"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                placeholder="e.g., My SaaS Tool"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount (USD)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Billing cycle
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`flex-1 py-2 rounded-lg font-medium transition ${
                  billingCycle === 'monthly'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`flex-1 py-2 rounded-lg font-medium transition ${
                  billingCycle === 'yearly'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Yearly
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-800 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? 'Adding...' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
