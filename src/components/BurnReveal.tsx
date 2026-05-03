'use client'

import { useEffect, useState } from 'react'

export default function BurnReveal({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 30)
    return () => clearInterval(interval)
  }, [])

  const clipPath = `polygon(0 0, ${progress}% 0, ${progress}% ${progress}%, 0 ${progress}%)`

  return (
    <div className="relative">
      <div className="fixed inset-0 bg-background z-50" style={{ clipPath }} />
      <div
        className="fixed top-0 left-0 pointer-events-none z-50 blur-[40px]"
        style={{
          width: `${progress}%`,
          height: `${progress}%`,
          background: 'rgba(249, 115, 22, 0.4)',
          transition: 'width 0.3s linear, height 0.3s linear'
        }}
      />
      <div style={{ opacity: progress > 95 ? 1 : 0, transition: 'opacity 0.5s' }}>
        {children}
      </div>
    </div>
  )
}
