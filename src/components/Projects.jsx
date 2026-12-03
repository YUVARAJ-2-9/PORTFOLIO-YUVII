import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BellRing, Armchair, ExternalLink, Layers } from 'lucide-react';
import HeroParticles from './HeroParticles';

const deckProjects = [
  {
    id: 'medremindr',
    title: 'MedRemindr',
    status: 'Practice Build',
    desc: 'Medication reminder concept focused on daily dose alerts and simple routine tracking without extra clutter.',
    honesty:
      'Early practice build—kept focused on clear schedule states while building steady coding habits.',
    tags: ['Practice Build', 'Reminder Flow'],
    icon: BellRing,
    github: 'https://github.com/YUVARAJ-2-9',
  },
  {
    id: 'seat-view',
    title: '3D Seat & Screen View',
    status: 'Starting Soon',
    desc: 'BookMyShow-inspired seat selection where clicking a 3D seat lets you preview how the screen looks from that exact seat before booking.',
    honesty:
      'Starting fresh—exploring how 3D seat angle and screen view preview can help compare seats.',
    tags: ['3D Seat View', 'Starting Soon'],
    icon: Armchair,
    github: 'https://github.com/YUVARAJ-2-9',
  },
];

const Projects = () => {
  const [phase, setPhase] = useState('orbiting');
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [shuffling, setShuffling] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let rafId;
    let reOrbitTimer;
    let cancelled = false;

    setOrbitAngle(0);
    setPhase('orbiting');

    const startTime = performance.now();
    const orbitDuration = 2200;

    const step = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / orbitDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setOrbitAngle(eased * 360);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setPhase('settled');
        reOrbitTimer = setTimeout(() => {
          if (!cancelled) {
            setCycle((c) => c + 1);
          }
        }, 7500);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(reOrbitTimer);
    };
  }, [cycle]);

  const handleSelectCard = (targetIndex) => {
    if (phase !== 'settled') return;

    const nextIndex =
      targetIndex === activeIndex
        ? (activeIndex + 1) % deckProjects.length
        : targetIndex;

    setShuffling(true);
    setTimeout(() => {
      setActiveIndex(nextIndex);
      setShuffling(false);
    }, 220);
  };

  const handleMouseMove = (e) => {
    if (phase !== 'settled' || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const orbitRadiusX = isMobile ? 24 : 96;
  const orbitRadiusY = isMobile ? 16 : 62;

  return (
    <section
      id="projects"
      className="relative w-full max-w-full bg-[#09090b] text-white py-14 sm:py-20 lg:min-h-[100dvh] flex flex-col justify-center px-4 sm:px-10 lg:px-20 overflow-x-clip"
    >
      <HeroParticles />

      <div className="max-w-5xl w-full mx-auto z-10 space-y-6">
        {/* Header */}
        <div className="space-y-1.5 text-left max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-[11px] font-mono backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>PROJECTS • HONEST STAGE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            What I&apos;m{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-emerald-400">
              building next.
            </span>
          </h2>
        </div>

        {/* Circular Orbit Sweep -> Stacked Deck Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Left: Interactive Cards */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1200 }}
            className="lg:col-span-7 relative min-h-[275px] sm:min-h-[340px] flex items-center justify-center select-none w-full"
          >
            {deckProjects.map((proj, idx) => {
              const Icon = proj.icon;
              const isFront = idx === activeIndex;

              const baseAngle = idx * 180;
              const rad = ((baseAngle + orbitAngle) * Math.PI) / 180;
              const orbitX = Math.cos(rad) * orbitRadiusX;
              const orbitY = Math.sin(rad) * orbitRadiusY;

              const settledX = shuffling
                ? isFront
                  ? isMobile
                    ? 16
                    : 48
                  : isMobile
                  ? -16
                  : -40
                : isFront
                ? 0
                : isMobile
                ? 8
                : 20;
              const settledY = shuffling ? -8 : isFront ? 0 : isMobile ? 6 : 12;
              const settledRotate = shuffling
                ? isFront
                  ? 5
                  : -5
                : isFront
                ? 0
                : 3;

              const isOrbiting = phase === 'orbiting';

              return (
                <motion.div
                  key={proj.id}
                  onClick={() => handleSelectCard(idx)}
                  animate={{
                    x: isOrbiting ? orbitX : settledX,
                    y: isOrbiting ? orbitY : settledY,
                    rotate: isOrbiting ? (idx === 0 ? -4 : 4) : settledRotate,
                    scale: isOrbiting ? 0.92 : isFront ? 1 : 0.95,
                    rotateX: !isOrbiting && isFront ? tilt.x : 0,
                    rotateY: !isOrbiting && isFront ? tilt.y : 0,
                  }}
                  transition={
                    isOrbiting
                      ? { duration: 0.03, ease: 'linear' }
                      : { type: 'spring', stiffness: 210, damping: 22 }
                  }
                  style={{
                    zIndex: isOrbiting
                      ? Math.sin(rad) > 0
                        ? 20
                        : 10
                      : isFront
                      ? 20
                      : 10,
                    transformStyle: 'preserve-3d',
                    background:
                      isFront || isOrbiting
                        ? 'linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(16,185,129,0.08) 55%, rgba(255,255,255,0.02) 100%)'
                        : 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(16,185,129,0.03) 60%, rgba(9,9,11,0.92) 100%)',
                    boxShadow:
                      isFront || isOrbiting
                        ? '0 20px 48px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.18)'
                        : '0 12px 30px rgba(0,0,0,0.45)',
                  }}
                  className={`w-full max-w-[440px] rounded-2xl sm:rounded-3xl border p-4 sm:p-7 flex flex-col justify-between backdrop-blur-xl cursor-pointer transition-colors ${
                    idx === 0 ? 'relative' : 'absolute top-0 left-0 right-0 mx-auto'
                  } ${
                    isFront || isOrbiting
                      ? 'border-emerald-400/50'
                      : 'border-white/10 opacity-75'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-emerald-300">
                        {proj.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg sm:text-2xl font-extrabold text-white">
                        {proj.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-200/85 leading-relaxed">
                        {proj.desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-mono text-emerald-300 hover:text-emerald-200 transition-colors"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Deck Selector & Honest Note */}
          <div className="lg:col-span-5 space-y-3 text-left w-full">
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 backdrop-blur-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-300 inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>PROJECTS</span>
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  {phase === 'orbiting' ? 'ORBITING' : deckProjects[activeIndex].status}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                {deckProjects.map((proj, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => handleSelectCard(idx)}
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        selected
                          ? 'bg-emerald-400/15 border-emerald-400/50 text-white'
                          : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-emerald-300 block">
                          {proj.status}
                        </span>
                        <span className="text-xs sm:text-sm font-bold truncate block">
                          {proj.title}
                        </span>
                      </div>
                      <span className="hidden sm:inline text-xs font-mono text-emerald-300 shrink-0">
                        {selected ? 'Active' : 'Open'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-zinc-300/80 leading-relaxed pt-2 border-t border-white/10">
                {deckProjects[activeIndex].honesty}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;