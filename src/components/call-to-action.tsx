'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Mail, SendHorizonal, AlertCircle } from 'lucide-react'

export default function CallToAction() {
  const [email, setEmail] = useState('')
  const [issue, setIssue] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [error, setError] = useState('')

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setShowSuccess(false)

    // Validation
    if (!email || !validateEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!issue.trim() || issue.trim().length < 10) {
      setError('Please describe the issue in at least 10 characters.')
      return
    }

    setIsSubmitting(true)

    try {
      // Replace with your actual API endpoint
      // await fetch('/api/report-issue', {
      //   method: 'POST',
      //   body: JSON.stringify({ email, issue }),
      // })

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setShowSuccess(true)
      setEmail('')
      setIssue('')
      setTimeout(() => setShowSuccess(false), 4000)
    } catch (err) {
      setError('Failed to send. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact_us" className="py-16 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Report an Issue
          </h2>
          <p className="mt-4 text-muted-foreground">
            Contact us if there is any problem, thank you.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-lg space-y-6">
            {/* Email Input */}
            <div className="bg-background has-[input:focus]:ring-muted relative grid grid-cols-[1fr_auto] items-center rounded-[calc(var(--radius)+0.75rem)] border pr-3 shadow shadow-zinc-950/5 has-[input:focus]:ring-2">
              <Mail className="pointer-events-none absolute inset-y-0 left-5 my-auto size-5 text-muted-foreground" />

              <input
                placeholder="Your email address"
                className="h-14 w-full bg-transparent pl-12 pr-3 text-base focus:outline-none placeholder:text-muted-foreground"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />

              <div className="md:pr-1.5 lg:pr-0">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="submit"
                  className="rounded-[calc(var(--radius)-0.25rem)]"
                >
                  <span className="hidden md:block">{isSubmitting ? 'Sending...' : 'Send'}</span>
                  <SendHorizonal className="relative mx-auto size-5 md:hidden" strokeWidth={2} />
                </Button>
              </div>
            </div>

            {/* Issue Description */}
            <div className="space-y-2">
              <label htmlFor="issue" className="sr-only">
                Describe your issue
              </label>
              <textarea
                id="issue"
                placeholder="Describe the issue in detail..."
                className="min-h-32 w-full resize-none rounded-xl border bg-background p-4 text-base focus:outline-none focus:ring-2 focus:ring-muted placeholder:text-muted-foreground"
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="size-4" />
                <span>{error}</span>
              </div>
            )}

            {/* Success Message */}
            {showSuccess && (
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Issue reported successfully! We’ll get back to you soon.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}