'use client'

import { useState } from 'react'
import { Logo } from '@/types'
import { logosByCategory, categoryLabels } from '@/lib/logos'
import ServiceLogo from './ServiceLogo'

interface LogoPickerProps {
  onSelect: (logo: Logo) => void
  onClose: () => void
}

export default function LogoPicker({ onSelect, onClose }: LogoPickerProps) {
  const [search, setSearch] = useState('')

  const filteredCategories = Object.entries(logosByCategory).map(([category, logos]) => ({
    category,
    label: categoryLabels[category],
    logos: logos.filter((logo) =>
      logo.name.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.logos.length > 0)

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Choose a service</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="overflow-y-auto flex-1 p-4">
          {filteredCategories.map(({ category, label, logos }) => (
            <div key={category} className="mb-6">
              <h3 className="text-sm font-medium text-gray-500 mb-3">{label}</h3>
              <div className="grid grid-cols-2 gap-2">
                {logos.map((logo) => (
                  <button
                    key={logo.key}
                    onClick={() => onSelect(logo)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition text-left"
                  >
                    <ServiceLogo logo={logo} name={logo.name} />
                    <span className="text-sm font-medium text-gray-900 truncate">
                      {logo.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <p className="text-center text-gray-500 py-8">No services found</p>
          )}
        </div>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => onSelect({ key: 'custom', name: search || 'Custom', category: 'productivity' })}
            className="w-full py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition"
          >
            + Add custom service
          </button>
        </div>
      </div>
    </div>
  )
}
