'use client'

import React from 'react'
import { Sparkles, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import Link from 'next/link'

const Footer = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <footer className="backdrop-blur-sm border-t px-6 py-8 relative z-10" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold" style={{ color: 'var(--foreground)' }}>Ena AI</h3>
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>
              Your intelligent AI chat assistant powered by advanced language models.
            </p>
          </div>
          
          {/* Product Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Features</Link></li>
              <li><Link href="/pricing" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Pricing</Link></li>
              <li><Link href="/api" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>API</Link></li>
              <li><Link href="/integrations" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Integrations</Link></li>
            </ul>
          </div>
          
          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/help" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Help Center</Link></li>
              <li><Link href="/documentation" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Documentation</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Contact Us</Link></li>
              <li><Link href="/status" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Status</Link></li>
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>About</Link></li>
              <li><Link href="/blog" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Blog</Link></li>
              <li><Link href="/careers" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Careers</Link></li>
              <li><Link href="/privacy" className="transition-colors hover:text-blue-600" style={{ color: 'var(--muted-foreground)' }}>Privacy</Link></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            © 2024 Ena AI. All rights reserved.
          </p>
          <p className="text-sm text-center" style={{ color: 'var(--muted-foreground)' }}>
            Developed by Hasnain Babar
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-colors"
              style={{ color: 'var(--muted-foreground)' }}
              title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 