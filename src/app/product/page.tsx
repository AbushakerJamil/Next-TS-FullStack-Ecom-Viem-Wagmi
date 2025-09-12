// app/product/[id]/page.tsx
import React from 'react'

export default function ProductDetails({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Product Details</h1>
        <p className="text-gray-600">Product ID: {params.id}</p>
        <p className="text-gray-600 mt-4">This is a placeholder for the product details page. Implement product details fetching and display here.</p>
      </div>
    </div>
  )
}