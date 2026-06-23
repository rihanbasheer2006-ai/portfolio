import { motion } from 'framer-motion'

export default function ExperienceCard({ role, organization, description }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="rounded-[2rem] border border-slate-700/70 bg-slate-900/60 p-6 shadow-2xl shadow-slate-950/20"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Experience</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-100">{role}</h3>
          <p className="mt-2 text-sm text-slate-400">{organization}</p>
        </div>
      </div>
      <p className="mt-5 leading-7 text-slate-300">{description}</p>
    </motion.article>
  )
}
