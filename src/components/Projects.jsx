import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BellRing, Armchair, ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import HeroParticles from './HeroParticles';

const projectsData = [
  {
    id: 'medremindr',
    title: 'MedRemindr',
    status: 'Practice Build',
    tagline: 'Simple daily medication reminder & check-in concept.',
    summary:
      'An early practice build exploring clean daily reminder flows so users can keep track of regular schedules without a cluttered interface.',
    focus: [
      'Honest scope kept small while building UI & state habits',
      'Focused on clear daily dose alerts and simple status feedback',
      'Iterating step-by-step alongside core CS & Java practice',
    ],
    tags: ['Practice Build', 'UI Flow', 'Early Stage'],
    icon: BellRing,
    github: 'https://github.com/YUVARAJ-2-9',
  },
  {
    id: 'seat-view-booking',
    title: '3D Seat & Screen View',
    status: 'Starting Soon',
    tagline: 'BookMyShow-inspired seat selection with screen-view preview from the chosen seat.',
    summary:
      'A ticket booking concept starting fresh: instead of picking seats only from a flat 2D grid, clicking a 3D seat lets you preview how the screen looks from that seat before deciding or switching.',
    focus: [
      'Interactive 3D seat selection linked to a screen-view preview',
      'Compare viewing angles/distances before committing to a seat',
      'Currently in planning & early setup phase—no over-promises',
    ],
    tags: ['3D Seat Concept', 'Booking UX', 'Starting Soon'],
    icon: Armchair,
    github: 'https://github.com/YUVARAJ-2-9',
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full max-w-full bg-[#09090b] text-white flex flex-col justify-center px-5 sm:px-12 lg:px-20 pt-24 pb-12 overflow-x-clip overflow-y-hidden"
    >
      <HeroParticles />

      <div className="max-w-5xl w-full mx-auto z-10 space-y-8">
        {!selectedProject ? (
          <>
            {/* Header */}
            <div className="space-y-2.5 text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-xs font-mono backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>PROJECTS • REAL &amp; HONEST</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                What I&apos;m{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-emerald-400">
                  building next.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Tap any card to open its full project view—honest current stage, no inflated
                claims.
              </p>
            </div>

            {/* 2 Clean Glassy Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projectsData.map((project, idx) => {
                const Icon = project.icon;

                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -6 }}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    style={{
                      background:
                        'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(16,185,129,0.06) 50%, rgba(255,255,255,0.02) 100%)',
                      boxShadow:
                        '0 20px 45px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14)',
                    }}
                    className="rounded-2xl border border-white/15 hover:border-emerald-400/55 p-6 sm:p-7 flex flex-col justify-between backdrop-blur-xl cursor-pointer transition-colors group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-11 h-11 rounded-xl bg-emerald-400/10 border border-emerald-400/25 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-emerald-300" />
                        </div>

                        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-emerald-300">
                          {project.status}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-200 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-zinc-300/80 leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-300">
                        <span>Open View</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        ) : (
          /* Dedicated Project Detail View on Tap/Click */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(16,185,129,0.07) 50%, rgba(255,255,255,0.02) 100%)',
              boxShadow:
                '0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.16)',
            }}
            className="rounded-3xl border border-white/15 p-6 sm:p-10 backdrop-blur-xl space-y-6"
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 text-xs font-mono text-zinc-200 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-emerald-300" />
                <span>Back to Projects</span>
              </button>

              <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300">
                {selectedProject.status}
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {selectedProject.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300/90 leading-relaxed max-w-3xl">
                {selectedProject.summary}
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                Current Direction
              </h3>
              <ul className="space-y-2 text-sm text-zinc-300/85">
                {selectedProject.focus.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-400/15 hover:bg-emerald-400/25 border border-emerald-400/40 text-xs font-mono text-emerald-200 transition-colors"
              >
                <span>View GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;