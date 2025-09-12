"use client"
import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useAccount, useReadContract } from "wagmi"
import { writeContract, readContract } from "@wagmi/core"
import { parseEther, formatEther } from "viem"
import config from "@/rainbowKitConfig"
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/component/constants"

// Enhanced Type definitions
interface Product {
    id: number
    name: string
    category: string
    image: string
    price: string        // ETH format
    priceInWei: bigint   // Wei format
    review: number
    stock: number
}

interface Order {
    id: number
    orderTime: Date
    product: Product
}

interface ProductCardProps {
    product: Product
    onBuyClick: (id: number) => void
    isLoading?: boolean
}

// Enhanced ProductCard Component
function ProductCard({ product, onBuyClick, isLoading = false }: ProductCardProps) {
    const { id, name, image, price, category, review, stock } = product

    return (
        <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 bg-white">
            <div className="product-image relative overflow-hidden rounded-md">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                        e.currentTarget.src = "/placeholder-product.jpg"
                    }}
                />
                {stock === 0 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="text-white font-semibold">Out of Stock</span>
                    </div>
                )}
            </div>
            
            <div className="product-info mt-3 space-y-2">
                <h3 className="product-name font-semibold text-lg text-gray-800 truncate">{name}</h3>
                <p className="product-category text-sm text-gray-600 capitalize">{category}</p>
                <div className="flex items-center justify-between">
                    <p className="product-price text-lg font-bold text-blue-600">{price} ETH</p>
                    <div className="flex items-center">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm text-gray-600 ml-1">{review}/5</span>
                    </div>
                </div>
                <p className={`product-stock text-sm font-medium ${
                    stock > 0 ? 'text-green-600' : 'text-red-500'
                }`}>
                    {stock > 0 ? `${stock} in stock` : "Out of stock"}
                </p>
                
                <div className="flex space-x-2 pt-2">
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
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                    >
                        {isLoading ? 'Buying...' : 'Buy Now'}
                    </button>
                </div>
            </div>
        </div>
    )
}

// Loading Skeleton Component
function ProductCardSkeleton() {
    return (
        <div className="border rounded-lg p-4 shadow-sm bg-white animate-pulse">
            <div className="w-full h-48 bg-gray-300 rounded-md mb-3"></div>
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

// Error Component
function ErrorMessage({ message, onRetry }: { message: string, onRetry: () => void }) {
    return (
        <div className="text-center py-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
                <div className="text-red-600 mb-4">
                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Products</h3>
                <p className="text-red-600 mb-4">{message}</p>
                <button
                    onClick={onRetry}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                    Try Again
                </button>
            </div>
        </div>
    )
}

// Main ProductList Component
export function ProductList() {
    const { address, isConnected } = useAccount()
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [buyingProductId, setBuyingProductId] = useState<number | null>(null)
    const [orders, setOrders] = useState<Order[]>([])
    const [showOrders, setShowOrders] = useState(false)
    const [ordersLoading, setOrdersLoading] = useState(false)

    // Read contract owner
    const { data: owner } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: CONTRACT_ABI,
        functionName: "getOwner",
    })

    const isOwner = isConnected && 
        typeof owner === "string" && 
        address && 
        owner.toLowerCase() === address.toLowerCase()

    // Fetch products function
    const fetchProducts = async () => {
        try {
            setLoading(true)
            setError(null)
            
            if (!CONTRACT_ADDRESS) {
                throw new Error("Contract address not configured")
            }

            const productsList: Product[] = []
            
            // Try to fetch products with IDs 1-20 (adjust range as needed)
            for (let i = 1; i <= 20; i++) {
                try {
                    const product = await readContract(config, {
                        address: CONTRACT_ADDRESS as `0x${string}`,
                        abi: CONTRACT_ABI,
                        functionName: "products",
                        args: [i],
                    }) as any[]

                    // Check if product exists (non-empty name)
                    if (product && product[1] && product[1].trim() !== "") {
                        productsList.push({
                            id: Number(product[0]),
                            name: product[1],
                            category: product[2],
                            image: product[3],
                            price: formatEther(product[4]),
                            priceInWei: product[4],
                            review: Number(product[5]),
                            stock: Number(product[6])
                        })
                    }
                } catch (err) {
                    // Product doesn't exist, continue to next
                    continue
                }
            }

            setProducts(productsList)
        } catch (err) {
            console.error("Error fetching products:", err)
            setError(err instanceof Error ? err.message : "Failed to fetch products")
        } finally {
            setLoading(false)
        }
    }

    // Buy product function
    const handleBuyProduct = async (id: number) => {
        if (!address || !isConnected) {
            alert("Please connect your wallet first!")
            return
        }

        try {
            setBuyingProductId(id)

            // Get product data
            const product = await readContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "products",
                args: [id],
            }) as any[]

            if (!product || product.length === 0) {
                throw new Error("Product not found!")
            }

            const productPrice = product[4]
            const productStock = product[6]
            const productName = product[1]

            if (Number(productStock) === 0) {
                throw new Error("Sorry, this product is out of stock!")
            }

            // Execute buy transaction
            const tx = await writeContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "buy",
                args: [id],
                value: productPrice,
            })

            console.log("Buy Transaction Hash:", tx)
            alert(`Purchase successful! You bought: ${productName}`)
            
            // Refresh products to update stock
            await fetchProducts()

        } catch (error) {
            console.error("Error while buying:", error)
            const errorMessage = error instanceof Error ? error.message : "Purchase failed!"
            alert(errorMessage)
        } finally {
            setBuyingProductId(null)
        }
    }

    // Fetch user orders
    const fetchUserOrders = async () => {
        if (!address || !isConnected) return

        try {
            setOrdersLoading(true)
            
            const orderCount = await readContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "ordersCount",
                args: [address],
            }) as bigint

            const ordersList: Order[] = []

            for (let i = 0; i < Number(orderCount); i++) {
                const order = await readContract(config, {
                    address: CONTRACT_ADDRESS as `0x${string}`,
                    abi: CONTRACT_ABI,
                    functionName: "orders",
                    args: [address, i],
                }) as any[]

                const orderTime = order[0]
                const product = order[1]

                ordersList.push({
                    id: i,
                    orderTime: new Date(Number(orderTime) * 1000),
                    product: {
                        id: Number(product[0]),
                        name: product[1],
                        category: product[2],
                        image: product[3],
                        price: formatEther(product[4]),
                        priceInWei: product[4],
                        review: Number(product[5]),
                        stock: Number(product[6])
                    }
                })
            }

            setOrders(ordersList.reverse()) // Show newest first
        } catch (error) {
            console.error("Error fetching orders:", error)
        } finally {
            setOrdersLoading(false)
        }
    }

    // Load products on component mount
    useEffect(() => {
        fetchProducts()
    }, [])

    // Load orders when user connects
    useEffect(() => {
        if (isConnected && address) {
            fetchUserOrders()
        }
    }, [isConnected, address])

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">Decentralized Marketplace</h1>
                    
                    {isConnected ? (
                        <div className="space-y-2">
                            <p className="text-gray-600">
                                Connected: <span className="font-mono text-sm">{address}</span>
                            </p>
                            {isOwner && (
                                <p className="text-green-600 font-semibold">✓ You are the contract owner!</p>
                            )}
                        </div>
                    ) : (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-yellow-800">Please connect your wallet to view and purchase products</p>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 mt-4">
                        <button
                            onClick={fetchProducts}
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                        >
                            {loading ? 'Loading...' : 'Refresh Products'}
                        </button>
                        
                        {isConnected && (
                            <button
                                onClick={() => {
                                    setShowOrders(!showOrders)
                                    if (!showOrders) fetchUserOrders()
                                }}
                                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                {showOrders ? 'Hide Orders' : `My Orders (${orders.length})`}
                            </button>
                        )}
                    </div>
                </div>

                {/* Orders Section */}
                {showOrders && (
                    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Your Orders</h2>
                        {ordersLoading ? (
                            <p className="text-center py-4">Loading orders...</p>
                        ) : orders.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">No orders found</p>
                        ) : (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order.id} className="border rounded-lg p-4 flex items-center space-x-4">
                                        <img
                                            src={order.product.image}
                                            alt={order.product.name}
                                            className="w-16 h-16 object-cover rounded"
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-semibold">{order.product.name}</h3>
                                            <p className="text-sm text-gray-600">{order.product.category}</p>
                                            <p className="text-sm font-medium">{order.product.price} ETH</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-gray-500">
                                                {order.orderTime.toLocaleDateString()}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {order.orderTime.toLocaleTimeString()}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Products Section */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-6">Products ({products.length})</h2>
                    
                    {error ? (
                        <ErrorMessage message={error} onRetry={fetchProducts} />
                    ) : loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <ProductCardSkeleton key={i} />
                            ))}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-gray-400 mb-4">
                                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Products Found</h3>
                            <p className="text-gray-500">There are currently no products listed in the marketplace.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onBuyClick={handleBuyProduct}
                                    isLoading={buyingProductId === product.id}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}