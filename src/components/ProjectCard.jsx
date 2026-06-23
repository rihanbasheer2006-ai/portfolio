import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function ProjectCard({ title, description, technologies, githubUrl, demoUrl }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group overflow-hidden rounded-[2rem] border border-slate-700/70 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/30 transition hover:-translate-y-1"
    >
      <div className="aspect-[16/9] rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-5">
        <div className="flex h-full flex-col items-start justify-between rounded-3xl border border-slate-700/70 bg-slate-950/80 p-6 text-left shadow-inner shadow-slate-950/50">
          <div>
            <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
            {technologies.map((tech) => (
              <span key={tech} className="rounded-full bg-slate-900/90 px-3 py-1">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-5 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700"
        >
          GitHub
          <ArrowRight size={16} />
        </a>
        <a
          href={demoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-950/70 px-5 py-2 text-sm font-medium text-cyan-300 transition hover:bg-slate-900"
        >
          Live Demo
          <ArrowRight size={16} />
        </a>
      </div>
    </motion.article>
  )
}
