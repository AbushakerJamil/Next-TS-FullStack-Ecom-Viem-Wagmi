"use client"
import React from "react"
import { useAccount, useReadContract } from "wagmi"
import { writeContract, readContract } from "@wagmi/core"
import { parseEther, formatEther } from "viem"
import config from "@/rainbowKitConfig"
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/component/constants"

// Type definitions for better type safety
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

export function ProductList() {
    const { address, isConnected } = useAccount()

    const { data: owner } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: CONTRACT_ABI,
        functionName: "getOwner",
    })

    const isOwner =
        isConnected &&
        typeof owner === "string" &&
        address &&
        owner.toLowerCase() === address.toLowerCase()

    const listProduct = async (
        id: number,
        name: string,
        category: string, 
        image: string,
        price: number,
        review: number,
        stock: number
    ) => {
        if (!isOwner) {
            alert("Only the owner can list products!")
            return
        }
        try {
            const priceInWei = parseEther(price.toString())
            const tx = await writeContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "list",
                args: [id, name, category, image, priceInWei, review, stock],
            })
            console.log("Product listed! Tx Hash:", tx)
        } catch (error) {
            console.error(`Error from listProduct: ${error}`)
        }
    }

    // Fixed simpleBuy function using wagmi/viem pattern
    const simpleBuy = async (id: number) => {
        if (!address || !isConnected) {
            alert("Please connect your wallet first!")
            return
        }

        try {
            // First read the product data from mapping using readContract
            const product = await readContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "products",
                args: [id],
            }) as any[] // Type assertion since Solidity struct returns array

            if (!product || product.length === 0) {
                alert("Product not found!")
                return
            }

            // Get product data from the struct array
            // Based on contract struct: id(0), name(1), category(2), image(3), price(4), review(5), stock(6)
            const productPrice = product[4] // price is at index 4
            const productStock = product[6] // stock is at index 6
            const productName = product[1] // name is at index 1

            console.log("Product Name:", productName)
            console.log("Product Price (wei):", productPrice.toString())
            console.log("Product Stock:", productStock.toString())

            // Check if product is in stock
            if (Number(productStock) === 0) {
                alert("Sorry, this product is out of stock!")
                return
            }

            // Use writeContract for the buy transaction
            const tx = await writeContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "buy",
                args: [id],
                value: productPrice, // Send the product price as value
            })

            console.log("Buy Transaction Hash:", tx)
            alert(`Purchase successful! You bought: ${productName}`)

        } catch (error) {
            console.error("Error while buying:", error)
            alert("Purchase failed!")
        }
    }

    // Alternative approach for button click
    // const handleBuyClick = async (id: number) => {
    //     if (!address || !isConnected) {
    //         alert("Please connect your wallet first!")
    //         return
    //     }

    //     try {
    //         // First get the product data
    //         const product = await readContract(config, {
    //             address: CONTRACT_ADDRESS as `0x${string}`,
    //             abi: CONTRACT_ABI,
    //             functionName: "products",
    //             args: [id],
    //         }) as any[]

    //         if (!product || product.length === 0) {
    //             alert("Product not found!")
    //             return
    //         }

    //         const productPrice = product[4] // price is at index 4
    //         const productStock = product[6] // stock is at index 6
            
    //         console.log("Product Price (wei):", productPrice.toString())
    //         console.log("Product Stock:", productStock.toString())

    //         if (Number(productStock) === 0) {
    //             alert("Sorry, this product is out of stock!")
    //             return
    //         }

    //         const tx = await writeContract(config, {
    //             address: CONTRACT_ADDRESS as `0x${string}`,
    //             abi: CONTRACT_ABI,
    //             functionName: "buy",
    //             args: [id],
    //             value: productPrice,
    //         })

    //         console.log("Buy Transaction Hash:", tx)
    //         alert("Purchase successful!")
    //     } catch (error) {
    //         console.error("Error while buying:", error)
    //         alert("Purchase failed!")
    //     }
    // }

    // Get single product details
    const getProduct = async (id: number): Promise<Product | null> => {
        try {
            if (!CONTRACT_ADDRESS) {
                console.error("Contract address not found!")
                return null
            }

            const product = await readContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "products",
                args: [id],
            }) as any[]

            if (!product || product.length === 0) {
                console.log("Product not found!")
                return null
            }

            // Convert bigint to number/string for easier handling
            return {
                id: Number(product[0]),           // id
                name: product[1],                 // name
                category: product[2],             // category
                image: product[3],                // image
                price: formatEther(product[4]),   // price in ETH
                priceInWei: product[4],           // price in Wei
                review: Number(product[5]),       // review
                stock: Number(product[6])         // stock
            }
        } catch (err) {
            console.error("Error getting product:", err)
            return null
        }
    }

    // Get all orders for connected user
    const getUserOrders = async (): Promise<Order[]> => {
        try {
            if (!address || !isConnected || !CONTRACT_ADDRESS) {
                console.log("Wallet not connected or contract not found!")
                return []
            }

            // Get user's order count
            const orderCount = await readContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "ordersCount",
                args: [address],
            }) as bigint

            console.log("Total orders for user:", orderCount.toString())

            const orders: Order[] = []

            // Loop through all orders (starting from 0)
            for (let i = 0; i < Number(orderCount); i++) {
                const order = await readContract(config, {
                    address: CONTRACT_ADDRESS as `0x${string}`,
                    abi: CONTRACT_ABI,
                    functionName: "orders",
                    args: [address, i],
                }) as any[]

                // order structure: [orderTime, product]
                // product structure: [id, name, category, image, price, review, stock]
                const orderTime = order[0]    // orderTime (uint256)
                const product = order[1]      // product struct array

                orders.push({
                    id: i,
                    orderTime: new Date(Number(orderTime) * 1000), // Convert to Date
                    product: {
                        id: Number(product[0]),           // product.id
                        name: product[1],                 // product.name
                        category: product[2],             // product.category
                        image: product[3],                // product.image
                        price: formatEther(product[4]),   // product.price in ETH
                        priceInWei: product[4],           // product.price in Wei
                        review: Number(product[5]),       // product.review
                        stock: Number(product[6])         // product.stock
                    }
                })
            }

            return orders

        } catch (error) {
            console.error("Error getting user orders:", error)
            return []
        }
    }

    const withdrawFunds = async () => {
        try {
            if (!isOwner) {
            return
            const tx = await writeContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "withdorw", // Note: matches contract typo
                args: [],
            })

            console.log("Withdraw Transaction Hash:", tx)
        }
        } catch (error) {
            console.error("Error withdrawing funds:", error)
        }
    }

    

    return (
        // <div></div>
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Product Management</h1>
            
            {isConnected ? (
                <div>
                    <p className="mb-2">Connected: {address}</p>
                    {isOwner && (
                        <p className="text-green-600 font-semibold">You are the contract owner!</p>
                    )}
                </div>
            ) : (
                <p className="text-red-600">Please connect your wallet</p>
            )}

            {/* You can add UI components here to test the functions */}
            <div className="mt-4">
                <button 
                    onClick={() => simpleBuy(1)} 
                    className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
                    disabled={!isConnected}
                >
                    Buy Product 1
                </button>
                
                <button 
                    onClick={async () => {
                        const product = await getProduct(1)
                        if (product) {
                            console.log("Product details:", product)
                            alert(`Product: ${product.name}, Price: ${product.price} ETH`)
                        }
                    }} 
                    className="bg-green-500 text-white px-4 py-2 rounded mr-2"
                    disabled={!isConnected}
                >
                    Get Product 1 Details
                </button>
                
                <button 
                    onClick={async () => {
                        const orders = await getUserOrders()
                        console.log("User orders:", orders)
                        alert(`You have ${orders.length} orders`)
                    }} 
                    className="bg-purple-500 text-white px-4 py-2 rounded"
                    disabled={!isConnected}
                >
                    Get My Orders
                </button>
            </div>
        </div>
    )
}