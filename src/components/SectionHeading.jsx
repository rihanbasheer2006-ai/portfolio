import { motion } from 'framer-motion'

export default function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-8 max-w-2xl"
    >
      <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">
        {subtitle}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
        {title}
      </h2>
    </motion.div>
  )
}
