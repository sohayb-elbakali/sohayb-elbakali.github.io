'use client'

import { useState } from 'react'
import { Send, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import emailjs from '@emailjs/browser'

const details = [
  { label: 'Email', value: 'sohaybelbakali@gmail.com', href: 'mailto:sohaybelbakali@gmail.com' },
  { label: 'Phone', value: '+212 638 742 555', href: 'tel:+212638742555' },
  { label: 'GitHub', value: 'sohayb-elbakali', href: 'https://github.com/sohayb-elbakali' },
  { label: 'LinkedIn', value: 'sohayb-el-bakali', href: 'https://linkedin.com/in/sohayb-el-bakali' },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(
        'service_5rhrbbb',
        'template_w11ipeh',
        {
          from_name: formData.name,
          from_email: formData.email,
          to_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        'iUK14_rcjllOIV3WL'
      )

      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const inputClass =
    'w-full px-3.5 py-2.5 text-base bg-white border border-slate-400 rounded-md text-brand-950 placeholder-slate-500 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-200 transition-colors'

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-4">
        <h2 className="rise display text-5xl leading-none lg:text-6xl">Your move.</h2>
        <p className="rise mt-5 text-lg leading-relaxed text-slate-700" style={{ '--i': 1 } as React.CSSProperties}>
          Open to full-time software engineering positions and interesting project collaborations.
        </p>
        {/* Phones only: on desktop the sidebar already shows these details. */}
        <dl className="mt-6 border-t border-slate-200 lg:hidden">
          {details.map((d) => (
            <div key={d.label} className="flex items-baseline gap-4 border-b border-slate-200">
              <dt className="w-16 flex-shrink-0 text-sm text-slate-600">{d.label}</dt>
              <dd className="min-w-0">
                <a
                  href={d.href}
                  {...(d.href.startsWith('https') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="block break-words py-3 font-medium"
                >
                  {d.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rise lg:col-span-8" style={{ '--i': 2 } as React.CSSProperties}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="First and last name"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="Collaboration on Startup Project"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                  placeholder="Salam! I'm reaching out regarding..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              <div role="status" aria-live="polite">
                {status === 'success' && (
                  <p className="flex items-center gap-2 text-sm font-medium text-brand-600">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                    Message sent successfully!
                  </p>
                )}
                {status === 'error' && (
                  <p className="flex items-center gap-2 text-sm font-medium text-rose-700">
                    <XCircle className="w-5 h-5 flex-shrink-0" />
                    Something went wrong. Please try again, or email me directly.
                  </p>
                )}
              </div>
            </form>
      </div>
    </div>
  )
}
