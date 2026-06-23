import { motion } from 'framer-motion'

export default function SkillCard({ skill, level, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group rounded-3xl border border-slate-700/70 bg-slate-900/60 p-6 shadow-2xl shadow-slate-950/30 transition hover:-translate-y-1 hover:border-cyan-400/40"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">{skill}</h3>
          <p className="mt-1 text-sm text-slate-400">{level}</p>
        </div>
        <span className="rounded-full border border-slate-700/80 bg-slate-950/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-200/90">
          {value}%
        </span>
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </motion.div>
  )
}
