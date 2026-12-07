'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, Loader2, CheckCircle2, XCircle, Github, Linkedin, Briefcase } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { tones, type Tone } from './theme'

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

  const contactInfo: { icon: typeof Mail; label: string; value: string; href: string | null; tone: Tone }[] = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sohaybelbakali@gmail.com',
      href: 'mailto:sohaybelbakali@gmail.com',
      tone: 'brand',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+212 638 742 555',
      href: 'tel:+212638742555',
      tone: 'teal',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Rabat, Morocco',
      href: null,
      tone: 'sky',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const inputClass =
    'w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-brand-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-400 focus:ring-4 focus:ring-brand-100 transition-all'

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-brand-900 tracking-tight">Get in <span className="text-brand-600">Touch</span></h2>
        <div className="section-underline" />
      </motion.div>

      <div className="grid gap-6 lg:gap-8">
        <motion.div variants={itemVariants} className="space-y-3">
          {/* Phones only: on desktop the sidebar already shows these details. */}
          <div className="lg:hidden space-y-3">
          {contactInfo.map((item) => {
            const Wrapper = item.href ? 'a' : 'div'
            return (
              <Wrapper
                key={item.label}
                href={item.href || undefined}
                className={`card flex items-center gap-4 p-4 ${item.href ? 'card-interactive group' : ''}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${tones[item.tone]}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-0.5">{item.label}</p>
                  <p className={`text-sm font-medium text-slate-800 truncate ${item.href ? 'group-hover:text-brand-600 transition-colors' : ''}`}>
                    {item.value}
                  </p>
                </div>
              </Wrapper>
            )
          })}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <a
              href="https://github.com/sohayb-elbakali"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-700 hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <Github className="w-5 h-5" />
              <span className="text-sm font-semibold">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/sohayb-el-bakali"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-[#0A66C2] text-white rounded-xl hover:bg-[#004182] hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <Linkedin className="w-5 h-5" />
              <span className="text-sm font-semibold">LinkedIn</span>
            </a>
          </div>
          </div>

          <div className="p-4 rounded-2xl bg-brand-50 border border-brand-100">
            <p className="text-xs font-bold text-brand-700 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Availability
            </p>
            <p className="text-sm text-slate-600">
              Open to full-time software engineering positions and interesting project collaborations.
            </p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="card p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-600 mb-2">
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
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-600 mb-2">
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
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-600 mb-2">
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
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-600 mb-2">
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
                  placeholder="Salam! I'm reaching out regarding a potential collaboration. I'm working on an exciting project in Morocco and would love to discuss how we could work together..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-6 py-3.5 bg-brand-800 text-white text-sm font-bold rounded-xl shadow-sm hover:shadow-md hover:bg-brand-900 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all flex items-center justify-center gap-2"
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

              {status === 'success' && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <p className="text-sm font-medium text-emerald-700">
                    Message sent successfully!
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3">
                  <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  <p className="text-sm font-medium text-rose-700">
                    Something went wrong. Please try again.
                  </p>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="mt-12 text-center">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Sohayb El Bakali. All rights reserved.
        </p>
      </motion.div>
    </motion.div>
  )
}
