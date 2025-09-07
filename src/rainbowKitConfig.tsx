"use client"

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { hardhat, zksync, mainnet, sepolia,holesky} from 'viem/chains';

export default getDefaultConfig({
  appName: 'NONEcom',
  projectId: process.env.NEXT_PUBLIC_WALLET_PROJECT_ID!,
  chains: [mainnet, hardhat, zksync, sepolia,holesky],
  ssr: true,
  
});