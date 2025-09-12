// app/components/ProductCardSkeleton.tsx
import React from 'react'

export default function ProductCardSkeleton() {
  return (
    <div className="border rounded-2xl p-4 shadow-sm bg-white animate-pulse">
      <div className="w-full h-64 bg-gray-300 rounded-md mb-3"></div>
      <div className="space-y-2">
        <div className="h-6 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-5 bg-gray-300 rounded w-1/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
        <div className="flex space-x-2 pt-2">
          <div className="flex-1 h-10 bg-gray-200 rounded-lg"></div>
          <div className="flex-1 h-10 bg-gray-300 rounded-lg"></div>
        </div>
      </div>
    </div>
  )
}