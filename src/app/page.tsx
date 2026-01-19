'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { Subscription } from '@/types'
import MonthlyTotal from '@/components/MonthlyTotal'
import SubscriptionCard from '@/components/SubscriptionCard'
import AddSubscription from '@/components/AddSubscription'

export default function Home() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    checkUser()
  }, [])

  async function checkUser() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }
    setUser(user)
    fetchSubscriptions()
  }

  async function fetchSubscriptions() {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) {
      setSubscriptions(data as Subscription[])
    }
    setLoading(false)
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-500">Loading...</div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Subspend</h1>
          <button
            onClick={handleSignOut}
            className="text-sm text-gray-500 hover:text-gray-700 transition"
          >
            Sign out
          </button>
        </header>

        <MonthlyTotal subscriptions={subscriptions} />

        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Subscriptions</h2>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add
            </button>
          </div>

          {subscriptions.length === 0 ? (
            <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
              <p className="text-gray-500 mb-4">No subscriptions yet</p>
              <button
                onClick={() => setShowAdd(true)}
                className="text-blue-600 font-medium hover:text-blue-700 transition"
              >
                Add your first subscription
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {subscriptions.map((subscription) => (
                <SubscriptionCard
                  key={subscription.id}
                  subscription={subscription}
                  onUpdate={fetchSubscriptions}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {showAdd && (
        <AddSubscription
          onAdd={fetchSubscriptions}
          onClose={() => setShowAdd(false)}
        />
      )}
    </main>
  )
}
