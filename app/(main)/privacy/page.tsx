'use client'

import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-xl" style={{ color: 'var(--muted-foreground)' }}>
              Last updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Privacy Content */}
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
                1. Information We Collect
              </h2>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We collect information you provide directly to us, such as when you:
              </p>
              <ul className="mb-6 list-disc pl-6 space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                <li>Create an account or sign up for our services</li>
                <li>Use our AI chat assistant</li>
                <li>Contact us for support</li>
                <li>Subscribe to our newsletters</li>
                <li>Participate in surveys or feedback</li>
              </ul>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                This information may include your name, email address, phone number, and any other information you choose to provide.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                2. Automatically Collected Information
              </h2>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                When you use our Service, we automatically collect certain information, including:
              </p>
              <ul className="mb-6 list-disc pl-6 space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                <li>Device information (IP address, browser type, operating system)</li>
                <li>Usage data (pages visited, features used, time spent)</li>
                <li>Chat conversations and interactions with our AI</li>
                <li>Cookies and similar tracking technologies</li>
                <li>Log files and analytics data</li>
              </ul>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                3. How We Use Your Information
              </h2>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We use the information we collect to:
              </p>
              <ul className="mb-6 list-disc pl-6 space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                <li>Provide, maintain, and improve our AI chat service</li>
                <li>Process and complete transactions</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Develop new features and services</li>
                <li>Protect against fraud and abuse</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                4. Information Sharing
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:
              </p>
              <ul className="mb-6 list-disc pl-6 space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                <li>With your explicit consent</li>
                <li>To comply with legal requirements</li>
                <li>To protect our rights and safety</li>
                <li>With service providers who assist in operating our service</li>
                <li>In connection with a business transfer or merger</li>
              </ul>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                5. Data Security
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                6. Data Retention
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this policy. We may retain certain information for longer periods to comply with legal obligations, resolve disputes, and enforce our agreements.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                7. Your Rights and Choices
              </h2>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                You have the right to:
              </p>
              <ul className="mb-6 list-disc pl-6 space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                <li>Access and update your personal information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt out of marketing communications</li>
                <li>Request data portability</li>
                <li>Object to certain processing activities</li>
                <li>Withdraw consent where applicable</li>
              </ul>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                8. Cookies and Tracking
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We use cookies and similar technologies to enhance your experience, analyze usage patterns, and provide personalized content. You can control cookie settings through your browser preferences, though disabling cookies may affect service functionality.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                9. Third-Party Services
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                Our service may contain links to third-party websites or integrate with third-party services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                10. Children's Privacy
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                11. International Data Transfers
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with this policy.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                12. Changes to This Policy
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. Your continued use of the service after changes become effective constitutes acceptance of the updated policy.
              </p>

              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
                13. Contact Us
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                <p className="mb-2" style={{ color: 'var(--foreground)' }}>
                  <strong>Email:</strong> privacy@ena.ai
                </p>
                <p className="mb-2" style={{ color: 'var(--foreground)' }}>
                  <strong>Address:</strong> [Your Business Address]
                </p>
                <p style={{ color: 'var(--foreground)' }}>
                  <strong>Website:</strong> https://ena.ai
                </p>
              </div>

              <div className="mt-12 p-6 rounded-lg border" style={{ backgroundColor: 'var(--muted)', borderColor: 'var(--border)' }}>
                <p className="text-sm text-center" style={{ color: 'var(--muted-foreground)' }}>
                  By using Ena AI, you acknowledge that you have read and understood this Privacy Policy and consent to the collection and use of your information as described herein.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 