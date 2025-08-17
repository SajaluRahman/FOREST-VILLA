'use client'
import { useState } from 'react'

const projectOptions = [
  { value: '', label: 'Select a project type' },
  { value: 'canopy', label: 'Canopy House Collection' },
  { value: 'stone', label: 'Stone & Glass Series' },
  { value: 'riverside', label: 'Riverside Retreats' },
  { value: 'custom', label: 'Custom Forest Villa' },
  { value: 'consultation', label: 'Design Consultation' }
]

export default function ContactForm() {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  return (
    <form
      className="contact-form bg-[#141414e6] p-12 rounded-2xl border border-[#d4af37]/30 backdrop-blur"
      onSubmit={async (e) => {
        e.preventDefault()
        setSending(true)
        setTimeout(() => {
          setSending(false)
          setSent(true)
          setTimeout(() => setSent(false), 2000)
          e.currentTarget.reset()
        }, 1500)
      }}
    >
      <div className="form-group mb-8">
        <label htmlFor="name" className="block text-[#d4af37] mb-2 font-medium">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full p-4 bg-black/50 border border-[#d4af37]/30 rounded-lg text-white text-base transition-all focus:border-[#d4af37] focus:shadow-[0_0_10px_rgba(212,175,55,0.2)]"
        />
      </div>
      <div className="form-group mb-8">
        <label htmlFor="email" className="block text-[#d4af37] mb-2 font-medium">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full p-4 bg-black/50 border border-[#d4af37]/30 rounded-lg text-white text-base transition-all focus:border-[#d4af37] focus:shadow-[0_0_10px_rgba(212,175,55,0.2)]"
        />
      </div>
      <div className="form-group mb-8">
        <label htmlFor="phone" className="block text-[#d4af37] mb-2 font-medium">Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="w-full p-4 bg-black/50 border border-[#d4af37]/30 rounded-lg text-white text-base transition-all focus:border-[#d4af37] focus:shadow-[0_0_10px_rgba(212,175,55,0.2)]"
        />
      </div>
      <div className="form-group mb-8">
        <label htmlFor="interest" className="block text-[#d4af37] mb-2 font-medium">Project Interest</label>
        <select
          id="interest"
          name="interest"
          className="w-full p-4 bg-black/50 border border-[#d4af37]/30 rounded-lg text-white text-base transition-all focus:border-[#d4af37]"
        >
          {projectOptions.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <div className="form-group mb-8">
        <label htmlFor="message" className="block text-[#d4af37] mb-2 font-medium">Your Vision</label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us about your dream forest villa..."
          className="w-full p-4 bg-black/50 border border-[#d4af37]/30 rounded-lg text-white text-base transition-all focus:border-[#d4af37] min-h-[120px] resize-vertical"
        />
      </div>
      <button
        type="submit"
        className={`btn w-full mt-5 py-4 px-10 border-2 border-[#d4af37] text-[#d4af37] bg-transparent font-medium tracking-wider transition-all duration-300 hover:bg-[#d4af37] hover:text-black ${sending ? 'opacity-70 pointer-events-none' : ''}`}
        disabled={sending}
        style={sent ? { background: '#d4af37', color: '#000' } : {}}
      >
        {sending ? 'Sending...' : sent ? 'Message Sent!' : 'Send Message'}
      </button>
    </form>
  )
}