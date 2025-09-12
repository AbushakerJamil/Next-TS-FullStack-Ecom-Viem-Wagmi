// app/components/ProductCard.tsx
import React from 'react'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  category: string
  image: string
  price: string
  priceInWei: bigint
  review: number
  stock: number
}

export default function ProductCard({ product, onBuyClick, isLoading = false }: { 
  product: Product, 
  onBuyClick: (id: number) => void, 
  isLoading?: boolean 
}) {
  const { id, name, image, price, category, review, stock } = product

  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-700 transform hover:scale-105 cursor-pointer">
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
      <div className="relative bg-white rounded-2xl overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-64 object-cover group-hover:scale-125 transition-transform duration-700"
            onError={(e) => { e.currentTarget.src = "/placeholder-product.jpg" }}
          />
          {stock === 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
          <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform -translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            {category}
          </div>
        </div>
        <div className="p-6 bg-gradient-to-br from-white to-gray-50">
          <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300 truncate">{name}</h3>
          <div className="flex items-center justify-between">
            <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{price} ETH</p>
            <div className="flex items-center">
              <span className="text-yellow-400">★</span>
              <span className="text-sm text-gray-600 ml-1">{review}/5</span>
            </div>
          </div>
          <p className={`text-sm font-medium mt-2 ${stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {stock > 0 ? `${stock} in stock` : "Out of stock"}
          </p>
          <div className="flex space-x-2 pt-4">
            <Link
              href={`/product/${id}`}
              className="flex-1 text-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            >
              View Details
            </Link>
            <button
              onClick={() => onBuyClick(id)}
              disabled={stock === 0 || isLoading}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                stock === 0 || isLoading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
              }`}
            >
              {isLoading ? 'Buying...' : 'Buy Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}