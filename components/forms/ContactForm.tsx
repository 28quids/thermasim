'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'

interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  projectType: string
  projectDetails: string
  budget?: string
  consent: boolean
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name */}
      <Input
        label="Full Name"
        type="text"
        placeholder="John Smith"
        required
        error={errors.name?.message}
        {...register('name', {
          required: 'Name is required',
          minLength: {
            value: 2,
            message: 'Name must be at least 2 characters',
          },
        })}
      />

      {/* Email */}
      <Input
        label="Email Address"
        type="email"
        placeholder="john@example.com"
        required
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address',
          },
        })}
      />

      {/* Phone */}
      <Input
        label="Phone Number"
        type="tel"
        placeholder="07123 456789"
        error={errors.phone?.message}
        {...register('phone', {
          pattern: {
            value: /^[0-9\s\-\+\(\)]+$/,
            message: 'Invalid phone number',
          },
        })}
      />

      {/* Company */}
      <Input
        label="Company Name"
        type="text"
        placeholder="ABC Construction Ltd"
        error={errors.company?.message}
        {...register('company')}
      />

      {/* Project Type */}
      <Select
        label="Project Type"
        required
        error={errors.projectType?.message}
        options={[
          { value: '', label: 'Please select...' },
          { value: 'part-o', label: 'Part O Compliance' },
          { value: 'tm59', label: 'TM59 Assessment' },
          { value: 'both', label: 'Part O + TM59' },
          { value: 'not-sure', label: 'Not Sure' },
          { value: 'other', label: 'Other' },
        ]}
        {...register('projectType', {
          required: 'Please select a project type',
        })}
      />

      {/* Project Details */}
      <Textarea
        label="Project Details"
        placeholder="Tell us about your project. Include information such as number of units, location, timeline, and any specific requirements..."
        required
        rows={6}
        error={errors.projectDetails?.message}
        {...register('projectDetails', {
          required: 'Please provide project details',
          minLength: {
            value: 20,
            message: 'Please provide more details (at least 20 characters)',
          },
        })}
      />

      {/* Budget */}
      <Select
        label="Budget Range (Optional)"
        error={errors.budget?.message}
        options={[
          { value: '', label: 'Prefer not to say' },
          { value: '250-400', label: '£250 - £400' },
          { value: '400-600', label: '£400 - £600' },
          { value: '600-800', label: '£600 - £800' },
          { value: '800+', label: '£800+' },
        ]}
        {...register('budget')}
      />

      {/* Consent Checkbox */}
      <div className="flex items-start">
        <input
          type="checkbox"
          id="consent"
          className="mt-1 h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
          {...register('consent', {
            required: 'You must agree to the privacy policy',
          })}
        />
        <label htmlFor="consent" className="ml-3 text-sm text-gray-700">
          I agree to the{' '}
          <a href="/privacy-policy" className="text-primary hover:underline">
            privacy policy
          </a>{' '}
          and consent to being contacted about my inquiry.
          <span className="text-red-500 ml-1">*</span>
        </label>
      </div>
      {errors.consent && (
        <p className="text-sm text-red-600 -mt-4">{errors.consent.message}</p>
      )}

      {/* Submit Status Messages */}
      {submitStatus === 'success' && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 font-medium">Thank you for your inquiry!</p>
          <p className="text-green-700 text-sm mt-1">
            We'll get back to you within 24 hours.
          </p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">Oops! Something went wrong.</p>
          <p className="text-red-700 text-sm mt-1">
            Please try again or email us directly at info@thermasim.co.uk
          </p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
      </Button>

      <p className="text-sm text-gray-600 text-center">
        We typically respond within 24 hours during business days
      </p>
    </form>
  )
}
