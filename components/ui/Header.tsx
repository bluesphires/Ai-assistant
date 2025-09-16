'use client'

import React, { useState } from 'react'
import { Sparkles, Sun, Moon, Menu, X } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Header = () => {
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const navigationLinks = [
    { href: '/features', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/help', label: 'Help' },
    { href: '/developer', label: 'Developer' }
  ]

  return (
    <>
      <header className="backdrop-blur-sm border-b px-6 py-4 relative z-50" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <Link href="/" className="text-xl font-bold hover:opacity-80 transition-opacity" style={{ color: 'var(--foreground)' }}>
              Ena AI
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigationLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                className={`transition-colors hover:text-blue-600 ${
                  pathname === link.href ? 'text-blue-600' : ''
                }`}
                style={{ color: pathname === link.href ? '#2563eb' : 'var(--muted-foreground)' }}
              >
                {link.label}
              </Link>
            ))}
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
            
            {/* Auth Buttons */}
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l" style={{ borderColor: 'var(--border)' }}>
              <Link 
                href="/signin"
                className="px-4 py-2 text-sm font-medium transition-colors hover:text-blue-600"
                style={{ color: 'var(--muted-foreground)' }}
              >
                Sign In
              </Link>
              <Link 
                href="/signup"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-medium rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Sign Up
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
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
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg transition-colors"
              style={{ color: 'var(--muted-foreground)' }}
              title="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black transition-opacity duration-300"
          style={{ opacity: isMobileMenuOpen ? 0.5 : 0 }}
          onClick={closeMobileMenu}
        />
        
        {/* Menu Panel */}
        <div 
          className={`absolute top-0 right-0 h-full w-1/2 transform transition-transform duration-300 ease-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ 
            backgroundColor: 'var(--card)', 
            borderLeft: '1px solid var(--border)',
            boxShadow: '-10px 0 25px -5px rgba(0, 0, 0, 0.1)'
          }}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'var(--border)' }}>
              <h2 className="text-xl font-bold" style={{ color: 'var(--foreground)' }}>
                Menu
              </h2>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                style={{ color: 'var(--muted-foreground)' }}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 px-6 py-8">
              <div className="space-y-6">
                {navigationLinks.map((link, index) => (
                  <div
                    key={link.href}
                    className={`transition-all duration-300 ${
                      isMobileMenuOpen 
                        ? 'opacity-100 translate-x-0' 
                        : 'opacity-0 translate-x-4'
                    }`}
                    style={{ 
                      transitionDelay: isMobileMenuOpen ? `${index * 100}ms` : '0ms'
                    }}
                  >
                    <Link 
                      href={link.href} 
                      onClick={closeMobileMenu}
                      className={`block py-3 text-xl font-medium transition-colors hover:text-blue-600 ${
                        pathname === link.href ? 'text-blue-600' : ''
                      }`}
                      style={{ color: pathname === link.href ? '#2563eb' : 'var(--muted-foreground)' }}
                    >
                      {link.label}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Auth Section */}
            <div className="p-6 border-t" style={{ borderColor: 'var(--border)' }}>
              <div className="space-y-4">
                <div
                  className={`transition-all duration-300 ${
                    isMobileMenuOpen 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-4'
                  }`}
                  style={{ 
                    transitionDelay: isMobileMenuOpen ? '400ms' : '0ms'
                  }}
                >
                  <Link 
                    href="/signin"
                    onClick={closeMobileMenu}
                    className="block py-3 px-4 text-lg font-medium transition-colors hover:text-blue-600 text-center rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-800"
                    style={{ 
                      color: 'var(--muted-foreground)',
                      borderColor: 'var(--border)'
                    }}
                  >
                    Sign In
                  </Link>
                </div>
                <div
                  className={`transition-all duration-300 ${
                    isMobileMenuOpen 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-4'
                  }`}
                  style={{ 
                    transitionDelay: isMobileMenuOpen ? '500ms' : '0ms'
                  }}
                >
                  <Link 
                    href="/signup"
                    onClick={closeMobileMenu}
                    className="block py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg font-medium rounded-lg transition-all duration-300 text-center transform hover:scale-105"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header 