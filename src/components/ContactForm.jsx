import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ContactForm() {
  const [formValues, setFormValues] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)
    if (!formValues.name || !formValues.email || !formValues.message || !emailValid) {
      setStatus('Please complete all fields with a valid email.')
      return
    }

    setStatus('Message sent successfully!')
    setFormValues({ name: '', email: '', message: '' })
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="rounded-[2rem] border border-slate-700/70 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span className="font-medium text-slate-100">Name</span>
          <input
            name="name"
            value={formValues.name}
            onChange={handleChange}
            type="text"
            placeholder="Your name"
            className="w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="font-medium text-slate-100">Email</span>
          <input
            name="email"
            value={formValues.email}
            onChange={handleChange}
            type="email"
            placeholder="Your email"
            className="w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70"
          />
        </label>
      </div>
      <label className="mt-5 block space-y-2 text-sm text-slate-300">
        <span className="font-medium text-slate-100">Message</span>
        <textarea
          name="message"
          value={formValues.message}
          onChange={handleChange}
          rows="6"
          placeholder="Tell me about your project"
          className="w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70"
        />
      </label>
      <button
        type="submit"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
      >
        Send Message
      </button>
      {status && <p className="mt-4 text-sm text-cyan-200/90">{status}</p>}
    </motion.form>
  )
}
