import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, GitBranch } from 'lucide-react';
import HeroParticles from './HeroParticles';

const servicesData = [
  {
    id: 'frontend-ui',
    title: 'Frontend & UI Prototypes',
    tag: 'UI & Motion',
    desc: 'Building clean, responsive interfaces and interactive UI motion using React, Tailwind CSS, and Framer Motion with honest, practical scope.',
    points: [
      'Responsive layouts across mobile and desktop viewports',
      'Smooth UI transitions & interactive component prototypes',
      'Clean dark/glassy styling kept focused and readable',
    ],
    icon: Layout,
  },
  {
    id: 'workflow-deploy',
    title: 'Developer Workflow & Deployment',
    tag: 'Tools & Live Builds',
    desc: 'Organizing code with Git & GitHub, working across VS Code and IntelliJ IDEA, and shipping web builds cleanly on Vercel.',
    points: [
      'Structured commits and clean repository habits on Git & GitHub',
      'Practical editor setup in VS Code and IntelliJ IDEA',
      'Live web build deployment and preview checks on Vercel',
    ],
    icon: GitBranch,
  },
];

const Services = () => {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [tilt, setTilt] = useState({ id: null, x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Automatically alternate subtle spotlight focus between the two cards when not hovered
  useEffect(() => {
    if (hoveredIndex !== null) return;
    const interval = setInterval(() => {
      setFocusedIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(interval);
  }, [hoveredIndex]);

  const activeIndex = hoveredIndex !== null ? hoveredIndex : focusedIndex;

  const handleMouseMove = (e, id) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ id, x: -py * 7, y: px * 9 });
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setTilt({ id: null, x: 0, y: 0 });
  };

  return (
    <section
      id="services"
      className="relative min-h-screen w-full max-w-full bg-[#09090b] text-white flex flex-col justify-center px-4 sm:px-10 lg:px-20 pt-24 pb-12 overflow-x-clip overflow-y-hidden"
    >
      <HeroParticles />

      <div className="max-w-5xl w-full mx-auto z-10 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-2 text-left max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-xs font-mono backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SERVICES • WHAT I CAN HELP WITH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            How I can{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-emerald-400">
              contribute.
            </span>
          </h2>
        </motion.div>

        {/* 2 Clean Honest Service Cards with Spotlight + 3D Tilt */}
        <div
          style={{ perspective: 1200 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {servicesData.map((service, idx) => {
            const Icon = service.icon;
            const isHighlighted = activeIndex === idx;
            const isTilting = tilt.id === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                animate={{
                  y: isHighlighted ? -6 : 0,
                  scale: isHighlighted ? 1.01 : 0.99,
                  rotateX: isTilting ? tilt.x : 0,
                  rotateY: isTilting ? tilt.y : 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 22,
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseMove={(e) => handleMouseMove(e, service.id)}
                onMouseLeave={handleMouseLeave}
                style={{
                  transformStyle: 'preserve-3d',
                  background: isHighlighted
                    ? 'linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(16,185,129,0.09) 52%, rgba(255,255,255,0.02) 100%)'
                    : 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(16,185,129,0.04) 50%, rgba(255,255,255,0.01) 100%)',
                  boxShadow: isHighlighted
                    ? '0 24px 55px rgba(0,0,0,0.5), 0 0 30px rgba(16,185,129,0.08), inset 0 1px 0 rgba(255,255,255,0.18)'
                    : '0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
                }}
                className={`relative rounded-2xl border p-6 sm:p-7 flex flex-col justify-between backdrop-blur-xl transition-colors overflow-hidden ${
                  isHighlighted ? 'border-emerald-400/55' : 'border-white/12'
                }`}
              >
                {/* Animated Top Accent Line */}
                <motion.div
                  animate={{
                    opacity: isHighlighted ? 1 : 0.25,
                    scaleX: isHighlighted ? 1 : 0.4,
                  }}
                  transition={{ duration: 0.45 }}
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(52,211,153,0.85), transparent)',
                  }}
                  className="absolute top-0 left-0 right-0 h-[2px] origin-center"
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <motion.div
                      animate={{ scale: isHighlighted ? 1.06 : 1 }}
                      transition={{ duration: 0.35 }}
                      className="w-11 h-11 rounded-xl bg-emerald-400/10 border border-emerald-400/25 flex items-center justify-center"
                    >
                      <Icon className="w-5 h-5 text-emerald-300" />
                    </motion.div>

                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-emerald-300">
                      {service.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-300/85 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 text-xs sm:text-sm text-zinc-300/80">
                    {service.points.map((point, pIdx) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.15 + pIdx * 0.08 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-2.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;