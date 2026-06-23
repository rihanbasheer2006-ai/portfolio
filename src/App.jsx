import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, GitBranch, Link2, Mail, MapPin } from 'lucide-react'
import SectionHeading from './components/SectionHeading'
import SkillCard from './components/SkillCard'
import ProjectCard from './components/ProjectCard'
import ExperienceCard from './components/ExperienceCard'
import ContactForm from './components/ContactForm'

const skills = [
  { skill: 'HTML', level: 'Web structure', value: 95 },
  { skill: 'JavaScript', level: 'Interactive interfaces', value: 90 },
  { skill: 'SQL', level: 'Data management', value: 80 },
  { skill: 'Machine Learning', level: 'ML fundamentals', value: 78 },
  { skill: 'Artificial Intelligence', level: 'AI systems', value: 75 },
]

const projects = [
  {
    title: 'AI-Based Application',
    description:
      'A smart application prototype that leverages AI workflows to improve decision-making and automate routine tasks.',
    technologies: ['React', 'Node.js', 'Python', 'API'],
    githubUrl: 'https://github.com/',
    demoUrl: 'https://example.com/',
  },
  {
    title: 'Modern Portfolio Website',
    description:
      'A responsive portfolio experience built with modern UI, animations, and an immersive dark glassmorphism aesthetic.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/',
    demoUrl: 'https://example.com/',
  },
  {
    title: 'Full Stack MERN Application',
    description:
      'A full stack MERN application featuring authentication, dynamic data, and polished front-end interactions.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    githubUrl: 'https://github.com/',
    demoUrl: 'https://example.com/',
  },
]

const experience = {
  role: 'MERN Stack Internship',
  organization: 'CodeMe',
  description:
    'Completed internship training focused on MERN Stack development and gained practical experience in modern web application development.',
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        <header className="sticky top-0 z-50 rounded-[3rem] border border-slate-700/80 bg-slate-950/90 px-5 py-4 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="mx-auto flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/85">
                Rihaan Basheer
              </p>
              <p className="text-xs text-slate-400">Computer Science and Engineering Student</p>
            </div>
            <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <a href="#projects" className="transition hover:text-cyan-300">Projects</a>
              <a href="#skills" className="transition hover:text-cyan-300">Skills</a>
              <a href="#contact" className="transition hover:text-cyan-300">Contact</a>
            </nav>
          </div>
        </header>

        <main className="mt-10 space-y-24">
          <section id="hero" className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-8">
              <div className="rounded-[3rem] border border-cyan-400/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/70">Hello, I’m Rihaan</p>
                <h1 className="mt-4 text-5xl font-semibold leading-tight text-slate-100 sm:text-6xl">
                  Computer Science and Engineering Student
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  Passionate about technology and software development.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    View Projects
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:text-cyan-300"
                  >
                    Contact Me
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-[3rem] border border-slate-700/70 bg-slate-900/60 p-8 shadow-2xl shadow-slate-950/30"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.24),transparent_40%)]" />
              <div className="relative rounded-[2.5rem] bg-slate-950/90 p-10 text-center">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/15">
                  <span className="text-3xl font-semibold">RB</span>
                </div>
                <h2 className="text-2xl font-semibold text-slate-100">Hi, I&apos;m Rihaan Basheer</h2>
                <p className="mt-4 text-slate-400">
                  Building sleek digital experiences with a focus on responsive design, polished motion, and fast performance.
                </p>
              </div>
            </motion.div>
          </section>

          <section id="about" className="grid gap-8 lg:grid-cols-[0.9fr_0.7fr] lg:items-start">
            <div>
              <SectionHeading title="About Me" subtitle="Who I Am" />
              <div className="rounded-[3rem] border border-slate-700/70 bg-slate-900/65 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
                <p className="text-base leading-8 text-slate-300">
                  I am a Computer Science and Engineering student at Sree Narayana Guru College of Engineering and Technology. I am passionate about technology, software development, and emerging innovations in computer science.
                </p>
                <p className="mt-5 text-base leading-8 text-slate-300">
                  My interests include web development, machine learning, and artificial intelligence. I enjoy exploring new technologies, solving real-world problems, and building projects that enhance my technical skills and creativity.
                </p>
                <p className="mt-5 text-base leading-8 text-slate-300">
                  I am committed to continuous learning and professional growth. My goal is to build innovative solutions, contribute to meaningful projects, and establish a successful career in the technology industry.
                </p>
              </div>
            </div>
            <div className="space-y-7">
              <div className="rounded-[3rem] border border-slate-700/70 bg-slate-900/60 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
                <h3 className="text-lg font-semibold text-slate-100">Education</h3>
                <div className="mt-6 space-y-5">
                  <div className="space-y-3 rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">B.Tech in CSE</p>
                    <h4 className="text-xl font-semibold text-slate-100">Sree Narayana Guru College of Engineering and Technology</h4>
                    <p className="text-sm text-slate-400">Academic Year: 2024 – Present</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[3rem] border border-slate-700/70 bg-slate-900/65 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
                <h3 className="text-lg font-semibold text-slate-100">Location</h3>
                <p className="mt-4 text-slate-300">Kannur, Kerala, India</p>
                <div className="mt-4 flex items-center gap-2 text-cyan-300">
                  <MapPin size={18} />
                  <span>India</span>
                </div>
              </div>
            </div>
          </section>

          <section id="skills">
            <SectionHeading title="Skills" subtitle="What I Know" />
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {skills.map((skill) => (
                <SkillCard key={skill.skill} {...skill} />
              ))}
            </div>
          </section>

          <section id="experience" className="space-y-8">
            <SectionHeading title="Experience" subtitle="Professional Journey" />
            <ExperienceCard {...experience} />
          </section>

          <section id="projects" className="space-y-8">
            <SectionHeading title="Projects" subtitle="Recent Work" />
            <div className="grid gap-6 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </section>

          <section id="contact" className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr] lg:items-start">
            <div>
              <SectionHeading title="Contact" subtitle="Get In Touch" />
              <div className="rounded-[3rem] border border-slate-700/70 bg-slate-900/60 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
                <p className="text-base leading-8 text-slate-300">
                  I&apos;m available for internships, projects, and collaborations. Reach out if you want to build something impactful together.
                </p>
                <div className="mt-8 space-y-4 text-sm text-slate-300">
                  <div className="flex items-center gap-3 rounded-3xl bg-slate-950/80 p-4">
                    <Mail size={18} className="text-cyan-300" />
                    <span>rihanbasheer2006@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-3xl bg-slate-950/80 p-4">
                    <MapPin size={18} className="text-cyan-300" />
                    <span>Kannur, Kerala, India</span>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm />
          </section>
        </main>

        <footer className="mt-16 rounded-[3rem] border border-slate-700/70 bg-slate-900/80 px-6 py-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Rihaan Basheer</p>
              <p className="mt-2 text-slate-400">Computer Science and Engineering Student</p>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
                <GitBranch size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
                <Link2 size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
                <ExternalLink size={20} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
