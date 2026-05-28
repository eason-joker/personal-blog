'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#3a3a3a] bg-[#0a0a0a]/90 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-[#00ff88] glow">
          Blog
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-[#00ff88] transition-colors">首页</Link>
          <Link href="/posts" className="hover:text-[#00ff88] transition-colors">文章</Link>
          <Link href="/about" className="hover:text-[#00ff88] transition-colors">关于</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#e0e0e0]"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-[#3a3a3a]">
          <div className="flex flex-col p-4 gap-4">
            <Link href="/" className="hover:text-[#00ff88] transition-colors" onClick={() => setIsOpen(false)}>首页</Link>
            <Link href="/posts" className="hover:text-[#00ff88] transition-colors" onClick={() => setIsOpen(false)}>文章</Link>
            <Link href="/about" className="hover:text-[#00ff88] transition-colors" onClick={() => setIsOpen(false)}>关于</Link>
          </div>
        </div>
      )}
    </nav>
  )
}