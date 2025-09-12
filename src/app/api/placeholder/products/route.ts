// app/api/placeholder/products/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  const products = [
    { id: 1, name: 'Crypto T-Shirt', category: 'Clothing', image: 'https://via.placeholder.com/300', price: 0.01, review: 4.5, stock: 10 },
    { id: 2, name: 'Blockchain Mug', category: 'Accessories', image: 'https://via.placeholder.com/300', price: 0.005, review: 4.0, stock: 5 },
    { id: 3, name: 'NFT Poster', category: 'Art', image: 'https://via.placeholder.com/300', price: 0.02, review: 4.8, stock: 0 },
  ]
  return NextResponse.json(products)
}