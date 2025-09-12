import React from "react"
import { useReadContract, useAccount } from "wagmi"
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./constants"
import config from "@/rainbowKitConfig"
import { readContract, writeContract } from "@wagmi/core"
import { formatEther, parseEther } from "viem"

export function Practic() {
    const { isConnected, address } = useAccount()

    const { data: owner } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: CONTRACT_ABI,
        functionName: "getOwner",
    })

    const isOwner =
        isConnected && // 1 Wallet connect আছে কি না
        typeof owner === "string" && // 2 Contract থেকে পাওয়া owner ঠিক string (address) কি না
        address && // 3 Current user এর address আছে কি না
        owner.toLowerCase() === address.toLowerCase() // 4 Contract এর owner আর current user এর address এক কি না

    const productList = async (
        id: number,
        name: string,
        category: string,
        price: number,
        review: number,
        stock: number
    ) => {
        if (!isOwner) {
            alert("Only owner can call this function")
            return
        }
        try {
            const priceInWei = parseEther(price.toString())
            const tx = await writeContract(config, {
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: CONTRACT_ABI,
                functionName: "list",
                args: [id, name, category, priceInWei, review, stock],
            })
            console.log("productList TX :", tx)
        } catch (error) {
            console.error("error from productList:", error)
        }
    }

    const productBuy = async (id: number) => {
        if (!isConnected) {
            alert("you are not connected connect wallet")
            return
        }
        const product = (await readContract(config, {
            address: CONTRACT_ADDRESS,
            abi: CONTRACT_ABI,
            functionName: "products",
            args: [id],
        })) as any[]

        if (!product) {
            alert("Product not found!")
            return
        }

        const productPrice = product[4]
        const productStock = product[6]
        console.log("Product Price (wei):", productPrice.toString())
        console.log("Product Stock:", productStock.toString())

        if (Number(productStock) === 0) {
            alert("Sorry, this product is out of stock!")
            return
        }

        const tx = await writeContract(config, {
            address: CONTRACT_ADDRESS,
            abi: CONTRACT_ABI,
            functionName: "buy",
            args: [id],
            value: productPrice,
        })
        console.log("Buy Transaction Hash:", tx)
    }

    const getProduct = async (id: number) => {
        if (!CONTRACT_ADDRESS) {
            console.error("Contract address not found!")
            return null
        }

        const product = (await readContract(config, {
            address: CONTRACT_ADDRESS as `0x${string}`,
            abi: CONTRACT_ABI,
            functionName: "products",
            args: [id],
        })) as any[]

        if (!product || product.length === 0) {
            console.log("Product not found!")
            return null
        }

        return {
          id: Number(product[0]),
          name: product[1],
          categori: product[2],
          image: product[3],
          price: formatEther(product[4]),
          priceInWei: product[4],
          review: Number(product[5]),
          stock: Number(product[6])
        }
    }

    

    return <div>Practic</div>
}
