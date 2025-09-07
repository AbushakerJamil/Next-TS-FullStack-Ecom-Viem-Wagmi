"use client"

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { FaGithubSquare,FaCode } from "react-icons/fa";
// import {ConnectButton} from "../component/ConnectButton"

export default function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 backdrop-blur-xl border-b border-purple-500/20 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side - Title and GitHub link */}
        <div className="flex items-center space-x-6">
          {/* Logo/Title with animated glow */}
          <div className="flex items-center space-x-2 group">
            <div className="p-2 bg-purple-500/10 rounded-xl border border-purple-500/20 group-hover:border-purple-400/40 transition-all duration-300">
              <FaCode className="h-6 w-6 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent hover:from-purple-200 hover:via-white hover:to-purple-300 transition-all duration-500 cursor-default">
              NONCom
            </h1>
          </div>

          {/* GitHub link with enhanced styling */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
          >
            <FaGithubSquare className="h-4 w-4 text-gray-300 group-hover:text-white transition-colors duration-300" />
            <span className="hidden sm:inline text-gray-300 group-hover:text-white text-sm font-medium transition-colors duration-300">
              GitHub
            </span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>

        {/* Right side - Connect button with wrapper for styling */}
        <div className="flex items-center">
          <div className="relative">
            {/* Animated background glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
            <div className="relative">
              <ConnectButton />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle animated line at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-px">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-purple-400/0 via-purple-400/60 to-purple-400/0 animate-pulse"></div>
      </div>
    </header>
  )
}