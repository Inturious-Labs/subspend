'use client'

import { useState } from 'react'
import { Logo } from '@/types'
import { getLogoUrl } from '@/lib/logos'

interface ServiceLogoProps {
  logo?: Logo | null
  name: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-lg',
  lg: 'w-12 h-12 text-xl',
}

export default function ServiceLogo({ logo, name, size = 'md' }: ServiceLogoProps) {
  const [imgError, setImgError] = useState(false)
  const logoUrl = logo ? getLogoUrl(logo) : null

  const fallback = (
    <div className={`${sizeClasses[size]} bg-gray-100 rounded-xl flex items-center justify-center font-semibold text-gray-600`}>
      {name.charAt(0).toUpperCase()}
    </div>
  )

  if (!logoUrl || imgError) {
    return fallback
  }

  return (
    <img
      src={logoUrl}
      alt={name}
      className={`${sizeClasses[size]} rounded-xl object-contain bg-white`}
      onError={() => setImgError(true)}
    />
  )
}
