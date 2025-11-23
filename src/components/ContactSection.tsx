'use client'

import { useState } from 'react'
import { Send, Mail, Phone, Loader2, Terminal, Play, FileCode, X } from 'lucide-react'
import emailjs from '@emailjs/browser'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [terminalOutput, setTerminalOutput] = useState<string[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addToTerminal = (text: string) => {
    setTerminalOutput(prev => [...prev, `> ${text}`])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setTerminalOutput(['> Initializing connection...', '> Compiling message...'])

    try {
      await emailjs.send(
        'service_5rhrbbb',
        'template_w11ipeh',
        {
          from_name: formData.name,
          from_email: formData.email,
          to_email: formData.email,
          subject: formData.subject,
          message: formData.message
        },
        'iUK14_rcjllOIV3WL'
      )

      setStatus('success')
      addToTerminal('Message sent successfully! 🚀')
      addToTerminal('Server responded with 200 OK')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => {
        setStatus('idle')
        setTerminalOutput([])
      }, 5000)
    } catch (error) {
      setStatus('error')
      addToTerminal('Error: Failed to send message ❌')
      addToTerminal('Check network connection and try again')
      setTimeout(() => {
        setStatus('idle')
        setTerminalOutput([])
      }, 5000)
    }
  }

  return (
    <section id="contact" className="min-h-[80vh] flex items-center py-32 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 mb-4">
            <Mail className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Get In Touch
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Let's build something amazing together
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info Side */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Contact Info</h3>
              <div className="space-y-4">
                <a
                  href="mailto:sohaybelbakali@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500 font-medium">Email</p>
                    <p className="text-sm text-gray-900 dark:text-white font-medium">sohaybelbakali@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+212638742555"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500 font-medium">Phone</p>
                    <p className="text-sm text-gray-900 dark:text-white font-medium">+212 638 742 555</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Code Editor Form */}
          <div className="lg:col-span-3">
            <div className="rounded-xl overflow-hidden bg-[#1e1e1e] shadow-2xl border border-gray-800 font-mono text-sm">
              {/* Editor Header */}
              <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-[#333]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="ml-4 flex items-center gap-2 text-gray-400 bg-[#1e1e1e] px-3 py-1 rounded-t-md text-xs">
                    <FileCode className="w-3 h-3 text-blue-400" />
                    <span>contact.tsx</span>
                    <X className="w-3 h-3 hover:text-white cursor-pointer" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-gray-400 text-xs px-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    TypeScript
                  </div>
                </div>
              </div>

              {/* Editor Body */}
              <div className="p-6 relative">
                {/* Line Numbers */}
                <div className="absolute left-0 top-6 bottom-0 w-12 flex flex-col items-end pr-4 text-gray-600 select-none">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="h-8 text-xs leading-8">{i + 1}</div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="pl-12 space-y-1">
                  <div className="text-gray-400">// Initialize contact form</div>
                  <div className="text-[#c586c0]">const <span className="text-[#4fc1ff]">message</span> = <span className="text-[#dcdcaa]">{'{'}</span></div>

                  <div className="flex items-center gap-2 pl-4 h-8">
                    <span className="text-[#9cdcfe]">name:</span>
                    <span className="text-[#ce9178]">"</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-transparent border-none outline-none text-[#ce9178] w-full p-0 focus:ring-0 h-full placeholder-[#ce9178]/50"
                      placeholder="John Doe"
                    />
                    <span className="text-[#ce9178]">",</span>
                  </div>

                  <div className="flex items-center gap-2 pl-4 h-8">
                    <span className="text-[#9cdcfe]">email:</span>
                    <span className="text-[#ce9178]">"</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-transparent border-none outline-none text-[#ce9178] w-full p-0 focus:ring-0 h-full placeholder-[#ce9178]/50"
                      placeholder="john@example.com"
                    />
                    <span className="text-[#ce9178]">",</span>
                  </div>

                  <div className="flex items-center gap-2 pl-4 h-8">
                    <span className="text-[#9cdcfe]">subject:</span>
                    <span className="text-[#ce9178]">"</span>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="bg-transparent border-none outline-none text-[#ce9178] w-full p-0 focus:ring-0 h-full placeholder-[#ce9178]/50"
                      placeholder="Project Inquiry"
                    />
                    <span className="text-[#ce9178]">",</span>
                  </div>

                  <div className="flex items-start gap-2 pl-4">
                    <span className="text-[#9cdcfe] mt-1.5">message:</span>
                    <span className="text-[#ce9178] mt-1.5">`</span>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="bg-transparent border-none outline-none text-[#ce9178] w-full p-0 focus:ring-0 resize-none leading-8 placeholder-[#ce9178]/50"
                      placeholder="Tell me about your project..."
                    />
                    <span className="text-[#ce9178] mt-auto">`</span>
                  </div>

                  <div className="text-[#dcdcaa]">{'}'}</div>
                  <div className="h-4"></div>

                  <div className="flex items-center gap-2">
                    <span className="text-[#c586c0]">await</span>
                    <span className="text-[#dcdcaa]">sendMessage</span>
                    <span className="text-[#ffd700]">(</span>
                    <span className="text-[#4fc1ff]">message</span>
                    <span className="text-[#ffd700]">)</span>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="flex items-center gap-2 px-4 py-2 bg-[#0e639c] hover:bg-[#1177bb] text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                      <span>Run Code</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Terminal Output */}
              {(status !== 'idle' || terminalOutput.length > 0) && (
                <div className="border-t border-[#333] bg-[#1e1e1e] p-4">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-2 uppercase tracking-wider">
                    <Terminal className="w-3 h-3" />
                    Terminal
                  </div>
                  <div className="font-mono text-xs space-y-1">
                    {terminalOutput.map((line, index) => (
                      <div key={index} className={`${line.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>
                        {line}
                      </div>
                    ))}
                    {status === 'sending' && (
                      <div className="animate-pulse text-blue-400">_</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
