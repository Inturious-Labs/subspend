export interface Subscription {
  id: string
  user_id: string
  service_name: string
  logo_key: string | null
  custom_logo_url: string | null
  amount: number
  currency: string
  billing_cycle: 'monthly' | 'yearly'
  created_at: string
  updated_at: string
}

export interface Logo {
  key: string
  name: string
  category: 'ai' | 'developer' | 'productivity' | 'media' | 'social'
  domain?: string
}
