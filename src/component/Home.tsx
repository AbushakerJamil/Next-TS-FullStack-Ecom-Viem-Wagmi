// frontend/app/page.tsx
"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAccount, useReadContract } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { readContract, writeContract } from '@wagmi/core';
import { formatEther } from 'viem';
import config from '@/rainbowKitConfig';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/component/constants';

// Type definitions
interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
  priceInWei: bigint;
  review: number;
  stock: number;
}

// Floating Particles Component
function FloatingParticles() {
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
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
}

// Interactive Button Component
function InteractiveButton({ children, href, className = "", onClick }: { 
  children: React.ReactNode, 
  href?: string, 
  className?: string,
  onClick?: () => void 
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { x, y, id: Date.now() };
    
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 1000);

    if (onClick) onClick();
  };

  const buttonContent = (
    <button
      className={`relative overflow-hidden transition-all duration-500 transform ${
        isHovered ? 'scale-110 rotate-1' : 'scale-100'
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute bg-white opacity-30 rounded-full animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '20px',
            height: '20px',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
      {children}
    </button>
  );

  if (href) {
    return <Link href={href}>{buttonContent}</Link>;
  }

  return buttonContent;
}

// Product Card Component
function ProductCard({ product, onBuyClick, isLoading = false }: { 
  product: Product, 
  onBuyClick: (id: number) => void, 
  isLoading?: boolean 
}) {
  const { id, name, image, price, category, review, stock } = product;

  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-700 transform hover:scale-105 cursor-pointer">
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
      <div className="relative bg-white rounded-2xl overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-64 object-cover group-hover:scale-125 transition-transform duration-700"
            onError={(e) => { e.currentTarget.src = "/placeholder-product.jpg"; }}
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
  );
}

// Product Card Skeleton
function ProductCardSkeleton() {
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
  );
}

// Error Message Component
function ErrorMessage({ message, onRetry }: { message: string; onRetry: () => void }) {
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
  );
}

// Hero Section
function HeroSection({ productCount }: { productCount: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentText, setCurrentText] = useState(0);
  const heroTexts = [
    "Decentralized Marketplace",
    "Web3 Shopping Experience",
    "Crypto Commerce Hub",
    "Blockchain Marketplace",
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText(prev => (prev + 1) % heroTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x / 10}px ${mousePosition.y / 10}px, rgba(255,0,150,0.3) 0%, transparent 50%)`,
        }}
      />
      <FloatingParticles />
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-bounce slow"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 min-h-screen flex items-center">
        <div className="text-center max-w-6xl mx-auto">
          <h1 className="text-4xl lg:text-7xl font-black mb-6 leading-tight">
            <span className="block text-white animate-fade-in-up">Welcome to</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 animate-gradient-x">
              {heroTexts[currentText]}
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto font-light animate-fade-in-up delay-300">
            Shop from {productCount} products with secure blockchain transactions.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-500">
            <InteractiveButton
              href="/products"
              className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold py-6 px-12 rounded-full shadow-2xl hover:shadow-pink-500/25"
            >
              Start Shopping
            </InteractiveButton>
            <ConnectButton.Custom>
              {({ account, chain, openConnectModal, mounted }) => {
                const ready = mounted;
                const connected = ready && account && chain;
                return (
                  <InteractiveButton
                    onClick={openConnectModal}
                    className={`font-bold py-6 px-12 rounded-full shadow-2xl transition-all duration-500 ${
                      connected 
                        ? 'bg-gradient-to-r from-green-400 to-blue-500 text-white shadow-green-500/25' 
                        : 'bg-transparent border-4 border-white text-white hover:bg-white hover:text-purple-900 shadow-white/25'
                    }`}
                  >
                    {connected ? '✅ Wallet Connected' : 'Connect Wallet'}
                  </InteractiveButton>
                );
              }}
            </ConnectButton.Custom>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Home Component
export default function Home() {
  const { address, isConnected } = useAccount();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [buyingProductId, setBuyingProductId] = useState<number | null>(null);
  const [navScrolled, setNavScrolled] = useState(false);

  // Read contract owner
  const { data: owner } = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: CONTRACT_ABI,
    functionName: 'getOwner',
  });

  const isOwner = isConnected && typeof owner === 'string' && address && owner.toLowerCase() === address.toLowerCase();

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!CONTRACT_ADDRESS) {
        // Fallback to NestJS API (replace with http://localhost:3000/products)
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to fetch products from API');
        const productsList = await response.json();
        setProducts(productsList.map((p: any) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          image: p.image,
          price: p.price.toString(),
          priceInWei: BigInt(Math.round(p.price * 1e18)),
          review: p.review,
          stock: p.stock,
        })));
      } else {
        const productsList: Product[] = [];
        for (let i = 1; i <= 20; i++) {
          try {
            const product = await readContract(config, {
              address: CONTRACT_ADDRESS as `0x${string}`,
              abi: CONTRACT_ABI,
              functionName: 'products',
              args: [i],
            }) as any[];
            if (product && product[1] && product[1].trim() !== '') {
              productsList.push({
                id: Number(product[0]),
                name: product[1],
                category: product[2],
                image: product[3],
                price: formatEther(product[4]),
                priceInWei: product[4],
                review: Number(product[5]),
                stock: Number(product[6]),
              });
            }
          } catch (err) {
            continue;
          }
        }
        setProducts(productsList);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  // Buy product
  const handleBuyProduct = async (id: number) => {
    if (!address || !isConnected) {
      alert('Please connect your wallet first!');
      return;
    }

    try {
      setBuyingProductId(id);
      const product = await readContract(config, {
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: CONTRACT_ABI,
        functionName: 'products',
        args: [id],
      }) as any[];
      if (!product || product.length === 0) {
        throw new Error('Product not found!');
      }
      const productPrice = product[4];
      const productStock = product[6];
      const productName = product[1];
      if (Number(productStock) === 0) {
        throw new Error('Sorry, this product is out of stock!');
      }
      const tx = await writeContract(config, {
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: CONTRACT_ABI,
        functionName: 'buy',
        args: [id],
        value: productPrice,
      });
      console.log('Buy Transaction Hash:', tx);
      // Record order in NestJS backend (replace with http://localhost:3000/orders)
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, userAddress: address, txHash: tx }),
      });
      alert(`Purchase successful! You bought: ${productName}`);
      await fetchProducts();
    } catch (error) {
      console.error('Error while buying:', error);
      const errorMessage = error instanceof Error ? error.message : 'Purchase failed!';
      alert(errorMessage);
    } finally {
      setBuyingProductId(null);
    }
  };

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="text-center text-white">
          <div className="relative">
            <div className="w-32 h-32 border-8 border-purple-500 border-t-pink-500 rounded-full animate-spin mx-auto mb-8"></div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-cyan-400 border-b-transparent rounded-full animate-spin mx-auto mt-4" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          <h2 className="text-3xl font-bold mb-4 animate-pulse">🚀 Loading Marketplace</h2>
          <p className="text-xl text-purple-200 animate-bounce">Preparing your shopping experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navigation */}
      {/* <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        navScrolled ? 'bg-white/95 backdrop-blur-lg shadow-2xl border-b border-purple-100' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className={`text-3xl font-black transition-all duration-300 ${
            navScrolled ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600' : 'text-white'
          } hover:scale-110`}>
            🛍️ DMarket
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className={`font-bold transition-all duration-300 hover:scale-105 ${
              navScrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-300'
            }`}>Home</Link>
            <Link href="/products" className={`font-bold transition-all duration-300 hover:scale-105 ${
              navScrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-300'
            }`}>Products</Link>
            {isConnected && (
              <Link href="/orders" className={`font-bold transition-all duration-300 hover:scale-105 ${
                navScrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-300'
              }`}>My Orders</Link>
            )}
            {isOwner && (
              <Link href="/admin" className={`font-bold transition-all duration-300 hover:scale-105 ${
                navScrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-300'
              }`}>Admin</Link>
            )}
          </div>
          <div className="transform hover:scale-105 transition-transform duration-300">
            <ConnectButton />
          </div>
        </div>
      </nav> */}

      {/* Main Content */}
      <main>
        <HeroSection productCount={products.length} />
        <section className="py-32 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-bounce"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-6xl lg:text-7xl font-black text-white mb-8 animate-fade-in-up">
                Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400">Products</span>
              </h2>
              <p className="text-2xl text-gray-300 max-w-4xl mx-auto animate-fade-in-up delay-200">
                Discover our top picks for you
              </p>
            </div>
            {error ? (
              <ErrorMessage message={error} onRetry={fetchProducts} />
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-8xl mb-8 animate-bounce">🛍️</div>
                <h3 className="text-4xl font-bold text-white mb-4">No Products Yet!</h3>
                <p className="text-2xl text-gray-300">New items are being added soon.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {products.slice(0, 8).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onBuyClick={handleBuyProduct}
                    isLoading={buyingProductId === product.id}
                  />
                ))}
              </div>
            )}
            <div className="text-center">
              <InteractiveButton
                href="/products"
                className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white font-bold py-6 px-12 rounded-full shadow-2xl hover:shadow-cyan-500/25"
              >
                Explore All Products
              </InteractiveButton>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Decentralized Marketplace
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Shop with cryptocurrency on a secure, transparent blockchain platform.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">🛍️</div>
              <h4 className="text-xl font-bold mb-4 text-purple-300">Shopping</h4>
              <div className="space-y-3">
                <Link href="/products" className="block text-gray-400 hover:text-white transition-colors hover:scale-105 transform duration-200">Browse Products</Link>
                <Link href="/products" className="block text-gray-400 hover:text-white transition-colors hover:scale-105 transform duration-200">Categories</Link>
              </div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">🔒</div>
              <h4 className="text-xl font-bold mb-4 text-blue-300">Security</h4>
              <div className="space-y-3">
                <p className="text-gray-400">Blockchain Security</p>
                <p className="text-gray-400">Smart Contracts</p>
              </div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">⚡️</div>
              <h4 className="text-xl font-bold mb-4 text-green-300">Features</h4>
              <div className="space-y-3">
                <p className="text-gray-400">Crypto Payments</p>
                <p className="text-gray-400">Global Access</p>
              </div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">🌐</div>
              <h4 className="text-xl font-bold mb-4 text-yellow-300">Community</h4>
              <div className="space-y-3">
                <p className="text-gray-400">Join Community</p>
                <p className="text-gray-400">Get Support</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-lg mb-4 md:mb-0">© 2025 DMarket. Built on blockchain.</p>
              <div className="flex space-x-6">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse delay-200"></div>
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-full animate-pulse delay-400"></div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-size: 200% 200%; background-position: left center; }
          50% { background-size: 200% 200%; background-position: right center; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .animate-gradient-x { animation: gradient-x 3s ease infinite; }
        .slow { animation-duration: 6s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>
    </div>
  );
}