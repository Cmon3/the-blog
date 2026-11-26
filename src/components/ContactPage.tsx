/**
 * Contact Page Component
 * 
 * Displays a contact form and contact information.
 * Features:
 * - Responsive two-column layout (form + contact info)
 * - Form validation and state management
 * - Contact information sidebar
 * - Call-to-action section
 */

'use client' // Required for useState hook

import { useState } from 'react'
import Link from 'next/link'
import { localePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

export default function ContactPage({ locale, dict }: { locale: Locale; dict: Dictionary['contact'] }) {
  // Form state management - tracks all form field values
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  /**
   * Handle input changes for all form fields
   * Updates the corresponding field in formData state
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value // Dynamically update the field that changed
    }))
  }

  /**
   * Handle form submission
   * Currently shows alert - replace with actual form submission logic
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault() // Prevent default form submission
    console.log('Form submitted:', formData)
    
    // TODO: Replace this with actual form submission to your backend
    // Examples: send to API endpoint, Formspree, Netlify Forms, etc.
    alert(dict.thanks)
    
    // Reset form after submission
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
          {dict.title}
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {dict.subtitle}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-wing rounded-2xl p-8 h-fit">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              {dict.connectTitle}
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary-purple/20 rounded-lg flex items-center justify-center">
                  <span className="text-primary-purple text-lg">✉</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{dict.email}</h3>
                  <p className="text-gray-600">hello@dragonflyblog.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-secondary-indigo/20 rounded-lg flex items-center justify-center">
                  <span className="text-secondary-indigo text-lg">🌐</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{dict.social}</h3>
                  <p className="text-gray-600">{dict.socialText}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent-green/20 rounded-lg flex items-center justify-center">
                  <span className="text-accent-green text-lg">📍</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{dict.location}</h3>
                  <p className="text-gray-600">{dict.locationText}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">{dict.whyTitle}</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                {dict.reasons.map((reason, i) => (
                  <li key={reason} className="flex items-center space-x-2">
                    <span className={`w-1.5 h-1.5 ${['bg-primary-purple', 'bg-secondary-indigo', 'bg-accent-green', 'bg-deep-purple'][i % 4]} rounded-full`}></span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              {dict.formTitle}
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  {dict.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-indigo focus:border-transparent transition-all duration-300"
                  placeholder={dict.namePlaceholder}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  {dict.emailLabel}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-indigo focus:border-transparent transition-all duration-300"
                  placeholder={dict.emailPlaceholder}
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                {dict.subject}
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-indigo focus:border-transparent transition-all duration-300"
                placeholder={dict.subjectPlaceholder}
              />
            </div>

            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                {dict.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-indigo focus:border-transparent transition-all duration-300 resize-vertical"
                placeholder={dict.messagePlaceholder}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                {dict.send}
              </button>
              <button
                type="button"
                onClick={() => setFormData({ name: '', email: '', subject: '', message: '' })}
                className="px-8 py-3 border border-gray-300 text-gray-600 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300"
              >
                {dict.clear}
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              {dict.required}
            </p>
          </form>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-wing rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {dict.joinTitle}
          </h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            {dict.joinText}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={localePath(locale, '/posts')}
              className="inline-flex items-center justify-center space-x-2 bg-white text-secondary-indigo px-6 py-3 rounded-lg font-semibold border border-secondary-indigo hover:bg-secondary-indigo hover:text-white transition-all duration-300"
            >
              <span>{dict.browse}</span>
              <span>📚</span>
            </Link>
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center space-x-2 text-deep-purple px-6 py-3 rounded-lg font-semibold hover:bg-white/50 transition-all duration-300 border border-deep-purple/30"
            >
              <span>{dict.newsletter}</span>
              <span>✨</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}