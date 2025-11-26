'use client'

import { useRef, useEffect, useState } from 'react'

export default function VisibilityChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const [chartWidth, setChartWidth] = useState(800)
  const chartHeight = 400
  const padding = 60

  // Sample data for the chart - 7 data points for last 7 days
  const data = [
    { day: 'Day 1', brandA: 22, brandB: 24, brandC: 32, brandD: 10, brandE: 6, brandF: 6 },
    { day: 'Day 2', brandA: 23, brandB: 23, brandC: 31, brandD: 11, brandE: 7, brandF: 5 },
    { day: 'Day 3', brandA: 22, brandB: 24, brandC: 30, brandD: 10, brandE: 6, brandF: 6 },
    { day: 'Day 4', brandA: 24, brandB: 25, brandC: 31, brandD: 9, brandE: 6, brandF: 5 },
    { day: 'Day 5', brandA: 23, brandB: 24, brandC: 32, brandD: 10, brandE: 7, brandF: 4 },
    { day: 'Day 6', brandA: 22, brandB: 24, brandC: 33, brandD: 10, brandE: 6, brandF: 5 },
    { day: 'Day 7', brandA: 22, brandB: 24, brandC: 32, brandD: 10, brandE: 6, brandF: 6 },
  ]

  const maxValue = 36

  // Colors matching the reference
  const colors = {
    brandA: '#3B82F6', // Blue
    brandB: '#FBBF24', // Yellow
    brandC: '#F97316', // Orange
    brandD: '#EC4899', // Pink
    brandE: '#A855F7', // Purple
    brandF: '#EF4444', // Red
  }

  // Update chart width on resize
  useEffect(() => {
    const updateWidth = () => {
      if (chartContainerRef.current) {
        const containerWidth = chartContainerRef.current.offsetWidth
        setChartWidth(containerWidth - 80) // Subtract space for Y-axis labels
      }
    }

    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  // Calculate points for each line
  const getPath = (values: number[]) => {
    const points = values.map((value, index) => {
      const x = padding + (index * (chartWidth - padding * 2)) / (values.length - 1)
      const y = chartHeight - padding - (value / maxValue) * (chartHeight - padding * 2)
      return `${x},${y}`
    })
    return `M ${points.join(' L ')}`
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="h-[400px] relative" ref={chartContainerRef}>
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-sm text-gray-600 pr-2">
          <span>36%</span>
          <span>27%</span>
          <span>18%</span>
          <span>9%</span>
          <span>0%</span>
        </div>

        {/* Chart area */}
        <div className="ml-12 h-full relative">
          <svg 
            width={chartWidth} 
            height={chartHeight} 
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            {/* Grid lines */}
            {[0, 9, 18, 27, 36].map((value) => {
              const y = chartHeight - padding - (value / maxValue) * (chartHeight - padding * 2)
              return (
                <line
                  key={value}
                  x1={padding}
                  y1={y}
                  x2={chartWidth - padding}
                  y2={y}
                  stroke="#E5E7EB"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                />
              )
            })}

            {/* Data lines */}
            <path
              d={getPath(data.map((d) => d.brandC))}
              fill="none"
              stroke={colors.brandC}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={getPath(data.map((d) => d.brandB))}
              fill="none"
              stroke={colors.brandB}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={getPath(data.map((d) => d.brandA))}
              fill="none"
              stroke={colors.brandA}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={getPath(data.map((d) => d.brandD))}
              fill="none"
              stroke={colors.brandD}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={getPath(data.map((d) => d.brandE))}
              fill="none"
              stroke={colors.brandE}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={getPath(data.map((d) => d.brandF))}
              fill="none"
              stroke={colors.brandF}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

