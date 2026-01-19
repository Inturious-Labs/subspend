import { Subscription } from '@/types'

interface MonthlyTotalProps {
  subscriptions: Subscription[]
}

export default function MonthlyTotal({ subscriptions }: MonthlyTotalProps) {
  const monthlyTotal = subscriptions.reduce((total, sub) => {
    const monthlyAmount = sub.billing_cycle === 'yearly'
      ? sub.amount / 12
      : sub.amount
    return total + monthlyAmount
  }, 0)

  const yearlyTotal = monthlyTotal * 12

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
      <p className="text-blue-100 text-sm font-medium mb-1">Monthly spending</p>
      <p className="text-4xl font-bold mb-4">
        ${monthlyTotal.toFixed(2)}
        <span className="text-lg font-normal text-blue-200">/mo</span>
      </p>
      <div className="flex items-center justify-between text-blue-100 text-sm">
        <span>{subscriptions.length} subscription{subscriptions.length !== 1 ? 's' : ''}</span>
        <span>${yearlyTotal.toLocaleString('en-US', { maximumFractionDigits: 0 })}/year</span>
      </div>
    </div>
  )
}
