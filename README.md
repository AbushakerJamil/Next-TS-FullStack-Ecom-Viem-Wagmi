* Decentralized Marketplace
A Web3 e-commerce platform built with Next.js, TypeScript, and Ethereum smart contracts. Buy products directly with cryptocurrency.
Show Image Show Image
 Features

 Smart Contract Payments - Secure ETH transactions
 Interactive UI - Modern animations and responsive design
 Wallet Integration - RainbowKit + Wagmi
 Product Management - Browse, buy, track orders
 Real-time Updates - Live stock and order sync

1. Tech Stack

Frontend: Next.js 14, TypeScript, Tailwind CSS
Web3: Wagmi, Viem, RainbowKit
Blockchain: Ethereum Smart Contracts

2. Quick Start
Prerequisites

Node.js 18+
MetaMask or Web3 wallet
Deployed smart contract

Installation

Clone & Install

bash   git clone https://github.com/your-username/decentralized-marketplace.git
   cd decentralized-marketplace
   npm install

Configure Contract

typescript   // components/constants/index.ts
   export const CONTRACT_ADDRESS = "0xYourContractAddress"
   export const CONTRACT_ABI = [/* Your ABI */]

Environment Setup

bash   # .env.local
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

Run Development

bash   npm run dev
   # Open http://localhost:3000
DMarket/
├── frontend/
│   ├── app/
│   │   ├── components/
│   │   │   ├── FloatingParticles.tsx
│   │   │   ├── InteractiveButton.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductCardSkeleton.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   ├── page.tsx (Home.tsx)
│   │   ├── products/page.tsx (Placeholder)
│   │   ├── orders/page.tsx (Placeholder)
│   │   ├── admin/page.tsx (Placeholder)
│   │   ├── _document.tsx
│   │   ├── globals.css
│   │   ├── rainbowKitConfig.ts
│   │   ├── constants.ts
│   ├── public/
│   │   ├── dmarket-favicon.ico
│   │   ├── placeholder-product.jpg
│   ├── package.json
│   ├── tailwind.config.js
│   ├── next.config.js
├── backend/
│   ├── src/
│   │   ├── products/
│   │   │   ├── products.module.ts
│   │   │   ├── products.service.ts
│   │   │   ├── products.controller.ts
│   │   │   ├── products.entity.ts
│   │   ├── orders/
│   │   │   ├── orders.module.ts
│   │   │   ├── orders.service.ts
│   │   │   ├── orders.controller.ts
│   │   │   ├── orders.entity.ts
│   │   ├── app.module.ts
│   │   ├── main.ts
│   ├── package.json
├── README.md
🔧 Smart Contract Requirements
Your contract needs these functions:
solidityfunction products(uint256 id) external view returns (
    uint256 id, string name, string category, 
    string image, uint256 price, uint256 review, uint256 stock
);
function buy(uint256 id) external payable;
function getOwner() external view returns (address);
function ordersCount(address user) external view returns (uint256);
function orders(address user, uint256 index) external view returns (
    uint256 orderTime, Product product
);
 Usage
Buyers

Connect wallet → Browse products → Buy with ETH → View orders

Owners

Connect owner wallet → Access admin features (if implemented)

4. Deployment
Vercel (Recommended)
bashnpm run build
vercel --prod
Add environment variables in Vercel dashboard.
Other Platforms

Build: npm run build
Static Export: npm run build && npm run export

* Core Functions
ProductList Component:

1. handleBuyProduct() - Purchase with ETH
2. fetchProducts() - Load all products
3. fetchUserOrders() - Get purchase history
4. Wallet connection & owner detection
5. Loading states & error handling

Homepage Component:

 Interactive animations & effects
 Featured products display
 Responsive design
 Smart contract integration

5. Known Issues

MetaMask may need page refresh on first connect
High gas fees on Ethereum mainnet (use testnet for development)

# License
MIT License - see LICENSE file.
* => Contributing

Fork repository
Create feature branch: git checkout -b feature-name
Commit changes: git commit -m 'Add feature'
Push & create Pull Request


Built with Next.js + Ethereum