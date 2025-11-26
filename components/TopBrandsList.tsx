'use client'

export default function TopBrandsList() {
  const brands = [
    {
      name: 'Brand C',
      visibility: 32.0,
      change: 2,
      trend: 'up',
      color: '#F97316', // Orange
    },
    {
      name: 'Brand B',
      visibility: 24.6,
      change: -1,
      trend: 'down',
      color: '#FBBF24', // Yellow
    },
    {
      name: 'Brand A',
      visibility: 22.1,
      change: 1,
      trend: 'up',
      color: '#3B82F6', // Blue
    },
    {
      name: 'Brand D',
      visibility: 10.3,
      change: 0,
      trend: 'neutral',
      color: '#EC4899', // Pink
    },
    {
      name: 'Brand E',
      visibility: 6.3,
      change: 3,
      trend: 'up',
      color: '#A855F7', // Purple
    },
    {
      name: 'Brand F',
      visibility: 6.0,
      change: -1,
      trend: 'down',
      color: '#EF4444', // Red
    },
    {
      name: 'Brand G',
      visibility: 0.0,
      change: -2,
      trend: 'down',
      color: '#6B7280', // Gray
    },
  ]

  const totalMentions = 889

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') {
      return (
        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      )
    } else if (trend === 'down') {
      return (
        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      )
    } else {
      return (
        <span className="w-4 h-4 flex items-center justify-center text-gray-400">—</span>
      )
    }
  }

  const getChangeColor = (trend: string) => {
    if (trend === 'up') return 'text-green-600'
    if (trend === 'down') return 'text-red-600'
    return 'text-gray-400'
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-1">Top Brands by Visibility</h2>
        <p className="text-sm text-gray-600">{totalMentions.toLocaleString()} mentions</p>
      </div>

      <div className="space-y-3">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: brand.color }}
              ></div>
              <span className="text-gray-900 font-medium truncate">{brand.name}</span>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <span className="text-gray-900 font-semibold">{brand.visibility.toFixed(1)}%</span>
              <div className={`flex items-center gap-1 ${getChangeColor(brand.trend)}`}>
                {getTrendIcon(brand.trend)}
                <span className="text-sm font-medium">
                  {brand.change > 0 ? '+' : ''}{brand.change !== 0 ? brand.change : '0'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}



