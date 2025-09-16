'use client'

import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'

export default function TermsPage() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="relative">
      <AnimatedBubbles />
      
      {/* Main Content */}
      <div className="px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-xl" style={{ color: 'var(--muted-foreground)' }}>
              Last updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Terms Content */}
          <div 
            className="prose prose-lg max-w-none p-8 rounded-2xl border shadow-xl backdrop-blur-sm"
            style={{ 
              backgroundColor: 'var(--card)', 
              borderColor: 'var(--border)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
          >
            <div style={{ color: 'var(--foreground)' }}>
              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                1. Acceptance of Terms
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                By accessing and using Ena AI ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                2. Description of Service
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                Ena AI provides an AI-powered chat assistant that uses advanced language models to help users with various tasks, including but not limited to answering questions, providing information, and assisting with creative and professional tasks.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                3. User Accounts
              </h2>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                To access certain features of the Service, you may be required to create an account. You are responsible for:
              </p>
              <ul className="mb-6 list-disc pl-6 space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Providing accurate and complete information during registration</li>
                <li>Notifying us immediately of any unauthorized use of your account</li>
              </ul>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                4. Acceptable Use
              </h2>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                You agree not to use the Service to:
              </p>
              <ul className="mb-6 list-disc pl-6 space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe upon the rights of others</li>
                <li>Transmit harmful, offensive, or inappropriate content</li>
                <li>Attempt to gain unauthorized access to the Service</li>
                <li>Use the Service for commercial purposes without authorization</li>
                <li>Interfere with or disrupt the Service or servers</li>
              </ul>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                5. Privacy and Data
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, to understand our practices regarding the collection and use of your information.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                6. Intellectual Property
              </h2>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                The Service and its original content, features, and functionality are and will remain the exclusive property of Ena AI and its licensors. The Service is protected by copyright, trademark, and other laws.
              </p>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                You retain ownership of content you create using the Service, but you grant us a license to use, store, and process your content to provide the Service.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                7. Limitation of Liability
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                In no event shall Ena AI, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the Service.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                8. Disclaimers
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                The Service is provided on an "AS IS" and "AS AVAILABLE" basis. Ena AI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                9. Service Modifications
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We reserve the right to modify or discontinue, temporarily or permanently, the Service with or without notice. You agree that Ena AI shall not be liable to you or to any third party for any modification, suspension, or discontinuance of the Service.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                10. Termination
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                11. Governing Law
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                These Terms shall be interpreted and governed by the laws of the jurisdiction in which Ena AI operates, without regard to its conflict of law provisions.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                12. Changes to Terms
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                13. Contact Information
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                <p className="mb-2" style={{ color: 'var(--foreground)' }}>
                  <strong>Email:</strong> legal@leena.ai
                </p>
                <p className="mb-2" style={{ color: 'var(--foreground)' }}>
                  <strong>Address:</strong> [Your Business Address]
                </p>
                <p style={{ color: 'var(--foreground)' }}>
                  <strong>Website:</strong> https://leena.ai
                </p>
              </div>

              <div className="mt-12 p-6 rounded-lg border" style={{ backgroundColor: 'var(--muted)', borderColor: 'var(--border)' }}>
                <p className="text-sm text-center" style={{ color: 'var(--muted-foreground)' }}>
                  By using Ena AI, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 