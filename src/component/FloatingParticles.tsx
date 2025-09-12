// app/components/FloatingParticles.tsx
import React from 'react'

export function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className={`absolute animate-bounce opacity-30 ${
            i % 4 === 0 ? 'w-2 h-2 bg-pink-400 rounded-full' :
            i % 4 === 1 ? 'w-3 h-3 bg-blue-400 rounded-full' :
            i % 4 === 2 ? 'w-2 h-2 bg-yellow-400 rounded-full' :
            'w-4 h-4 bg-green-400 rounded-full'
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  )
}