import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Coffee,
  Leaf,
  Send,
  Code2,
  GitBranch,
  Globe,
  Cpu,
} from 'lucide-react';
import HeroParticles from './HeroParticles';

const skillOrbitItems = [
  {
    id: 1,
    name: 'Java',
    group: 'Practicing',
    icon: Coffee,
    note: 'Practicing core syntax, OOPs concepts & problem logic',
  },
  {
    id: 2,
    name: 'Spring Basics',
    group: 'Backend',
    icon: Leaf,
    note: 'Learning foundational Spring concepts; advancing step by step',
  },
  {
    id: 3,
    name: 'Postman',
    group: 'Tool',
    icon: Send,
    note: 'Testing endpoints & inspecting request/response payloads',
  },
  {
    id: 4,
    name: 'VS Code',
    group: 'Tool',
    icon: Code2,
    note: 'Everyday editor for writing, debugging & organizing code',
  },
  {
    id: 5,
    name: 'Git & GitHub',
    group: 'Tool',
    icon: GitBranch,
    note: 'Tracking changes, commits & keeping practice repositories clean',
  },
  {
    id: 6,
    name: 'Vercel',
    group: 'Deploy',
    icon: Globe,
    note: 'Deploying web builds & previewing live updates',
  },
  {
    id: 7,
    name: 'DSA & CS',
    group: 'Learning',
    icon: Cpu,
    note: 'Actively studying data structures, algorithms & core CS subjects',
  },
];

// Automatic loop: 'stacked' -> 'dealing' -> 'orbiting' -> 'shuffling' -> 'dealing' -> 'orbiting'...
const Skills = () => {
  const [stage, setStage] = useState('stacked');
  const [paused, setPaused] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let t1, t2, t3, t4;

    setOrbitAngle(0);
    setStage('stacked');

    t1 = setTimeout(() => {
      setStage('dealing');
    }, 650);

    t2 = setTimeout(() => {
      setStage('orbiting');
    }, 1650);

    t3 = setTimeout(() => {
      setStage('shuffling');
    }, 8200);

    t4 = setTimeout(() => {
      setOrbitAngle(0);
      setCycleCount((c) => c + 1);
    }, 10450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [cycleCount]);

  useEffect(() => {
    if (stage !== 'orbiting' || paused) return;

    let rafId;
    let lastTime = performance.now();

    const animateOrbit = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setOrbitAngle((prev) => (prev + dt * 14) % 360);
      rafId = requestAnimationFrame(animateOrbit);
    };

    rafId = requestAnimationFrame(animateOrbit);
    return () => cancelAnimationFrame(rafId);
  }, [stage, paused]);

  const radius = isMobile ? 112 : 176;
  const totalCount = skillOrbitItems.length;

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full max-w-full bg-[#09090b] text-white flex flex-col justify-center items-center px-4 sm:px-10 pt-24 pb-12 overflow-x-clip overflow-y-hidden"
    >
      <HeroParticles />

      <div className="max-w-5xl w-full mx-auto z-10 flex flex-col items-center space-y-5">
        {/* Top Header */}
        <div className="text-center space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-xs font-mono backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SKILLS &amp; TOOLS • HONEST STACK</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            What I&apos;m{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-emerald-400">
              practicing &amp; learning.
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            No inflated ratings—just the tools I use day-to-day, the backend basics I&apos;m
            practicing, and the core CS &amp; DSA foundations I&apos;m actively building.
          </p>
        </div>

        {/* Open Orbit Arena */}
        <div
          className="relative w-full max-w-[460px] h-[320px] sm:h-[425px] flex items-center justify-center select-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            setHoveredSkill(null);
          }}
        >
          {/* Center Hub: 7+ Skills */}
          <motion.div
            animate={{
              scale: stage === 'shuffling' ? [1, 1.08, 1] : stage === 'stacked' ? 1.05 : 1,
            }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            style={{
              background:
                'radial-gradient(circle at 30% 25%, rgba(16,185,129,0.22), rgba(255,255,255,0.05) 70%)',
              boxShadow:
                '0 0 40px rgba(16,185,129,0.16), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-emerald-400/40 backdrop-blur-xl flex flex-col items-center justify-center text-center z-20"
          >
            <span className="text-lg sm:text-2xl font-extrabold text-white tracking-tight">
              7+ Skills
            </span>
            <span className="text-[10px] font-mono text-emerald-300/90 mt-0.5">
              {stage === 'shuffling'
                ? 'SHUFFLING'
                : stage === 'dealing'
                ? 'DEALING'
                : 'CORE STACK'}
            </span>
          </motion.div>

          {/* Orbiting Round Nodes */}
          {skillOrbitItems.map((item, idx) => {
            const Icon = item.icon;
            const baseAngle = (idx / totalCount) * 360 - 90;
            const currentRad = ((baseAngle + orbitAngle) * Math.PI) / 180;

            const spotX = Math.cos(currentRad) * radius;
            const spotY = Math.sin(currentRad) * radius;

            const spiralAngle = (idx * 55 + 35) * (Math.PI / 180);
            const swirlRadius = isMobile ? 48 : 78;
            const crossX = Math.cos(spiralAngle) * swirlRadius;
            const crossY = Math.sin(spiralAngle) * swirlRadius;

            let animateProps = {
              x: 0,
              y: -idx * 2,
              rotate: (idx - 3) * 2,
              scale: 0.94,
            };

            let transitionProps = {
              type: 'spring',
              stiffness: 140,
              damping: 18,
            };

            if (stage === 'dealing') {
              animateProps = {
                x: spotX,
                y: spotY,
                rotate: 0,
                scale: 1,
              };
              transitionProps = {
                type: 'spring',
                stiffness: 120,
                damping: 17,
                delay: idx * 0.06,
              };
            } else if (stage === 'shuffling') {
              animateProps = {
                x: [spotX, crossX * 0.45, -crossX, spotX * 0.85],
                y: [spotY, crossY * 0.45, -crossY, spotY * 0.85],
                rotate: [0, idx % 2 === 0 ? 18 : -18, idx % 2 === 0 ? -14 : 14, 0],
                scale: [1, 0.92, 1.05, 1],
              };
              transitionProps = {
                duration: 2.05,
                delay: idx * 0.05,
                times: [0, 0.35, 0.7, 1],
                ease: [0.22, 1, 0.36, 1],
              };
            } else if (stage === 'orbiting') {
              animateProps = {
                x: spotX,
                y: spotY,
                rotate: 0,
                scale: hoveredSkill?.id === item.id ? 1.08 : 1,
              };
              transitionProps = {
                duration: 0.03,
                ease: 'linear',
              };
            }

            return (
              <motion.div
                key={item.id}
                animate={animateProps}
                transition={transitionProps}
                onMouseEnter={() => setHoveredSkill(item)}
                onMouseLeave={() => setHoveredSkill(null)}
                style={{
                  zIndex: stage === 'stacked' ? idx + 1 : 15,
                  background:
                    'linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(16,185,129,0.08) 50%, rgba(255,255,255,0.03) 100%)',
                  boxShadow:
                    '0 12px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.16)',
                }}
                className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-white/15 hover:border-emerald-400/70 backdrop-blur-xl flex flex-col items-center justify-center text-center p-2 cursor-pointer transition-colors"
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300 mb-1 shrink-0" />
                <span className="text-[10px] sm:text-xs font-semibold text-white leading-tight line-clamp-2">
                  {item.name}
                </span>
                <span className="text-[8px] sm:text-[9px] font-mono text-emerald-300/75 mt-0.5">
                  {item.group}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Neat Bottom Strip: Hover Detail + Honest Breakdown */}
        
      </div>
    </section>
  );
};

export default Skills;