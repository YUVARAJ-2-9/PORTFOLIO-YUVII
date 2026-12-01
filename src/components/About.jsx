import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Target, Cpu, Boxes, Hammer, Flame } from 'lucide-react';
import HeroParticles from './HeroParticles';

const rummyCards = [
  {
    id: 1,
    tag: '01 • CORE CS',
    title: 'Core CS',
    subtitle: 'Fundamentals',
    desc: 'Understanding memory, OS basics & how systems work underneath.',
    icon: Cpu,
  },
  {
    id: 2,
    tag: '02 • OOPS',
    title: 'OOPs',
    subtitle: '4 Pillars & Design',
    desc: 'Encapsulation, Inheritance, Polymorphism & Abstraction in practice.',
    icon: Boxes,
  },
  {
    id: 3,
    tag: '03 • BUILD',
    title: 'Learning & Building',
    subtitle: 'Hands-On Work',
    desc: 'Turning concepts into real code & small projects step by step.',
    icon: Hammer,
  },
  {
    id: 4,
    tag: '04 • HABIT',
    title: 'Daily Upgrade',
    subtitle: 'Consistent Grind',
    desc: 'Showing up daily, doing dry runs, and improving without shortcuts.',
    icon: Flame,
  },
];

// Cycle: 'fan' -> 'close' -> 'shuffle' -> 'fan'
const About = () => {
  const [phase, setPhase] = useState('fan');
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (paused) return;

    const steps = [
      { state: 'fan', duration: 3600 },
      { state: 'close', duration: 1050 },
      { state: 'shuffle', duration: 2600 },
    ];

    let timeoutId;
    let currentIdx = 0;

    const tick = () => {
      const step = steps[currentIdx % steps.length];
      setPhase(step.state);
      timeoutId = setTimeout(() => {
        currentIdx += 1;
        tick();
      }, step.duration);
    };

    tick();
    return () => clearTimeout(timeoutId);
  }, [paused]);

  const getCardTransform = (index) => {
    const fanAngles = isMobile ? [-14, -5, 5, 14] : [-18, -6, 6, 18];
    const fanX = isMobile ? [-62, -21, 21, 62] : [-128, -43, 43, 128];
    const fanY = isMobile ? [12, 2, 2, 12] : [18, 2, 2, 18];

    if (phase === 'fan') {
      return {
        x: fanX[index],
        y: fanY[index],
        rotate: fanAngles[index],
        scale: 1,
        zIndex: index + 1,
        transition: { type: 'spring', stiffness: 115, damping: 20 },
      };
    }

    if (phase === 'close') {
      return {
        x: 0,
        y: -index * 2,
        rotate: (index - 1.5) * 1.2,
        scale: 0.97,
        zIndex: index + 1,
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      };
    }

    const weaveOrder = [0, 2, 1, 3];
    const weaveRank = weaveOrder.indexOf(index);
    const dir = index % 2 === 0 ? -1 : 1;
    const spread = isMobile ? 42 : 76;

    return {
      x: [0, dir * spread, -dir * (spread * 0.45), 0],
      y: [-index * 2, -14 - weaveRank * 4, 8, -((3 - weaveRank) * 2)],
      rotate: [0, dir * 11, -dir * 5, (weaveRank - 1.5) * 1.2],
      scale: [0.97, 1.03, 1.01, 0.97],
      zIndex: [index + 1, 10 + weaveRank, 20 + weaveRank, 10 + weaveRank],
      transition: {
        duration: 2.35,
        delay: weaveRank * 0.14,
        times: [0, 0.38, 0.72, 1],
        ease: [0.22, 1, 0.36, 1],
      },
    };
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full max-w-full bg-[#09090b] text-white flex items-center px-5 sm:px-12 lg:px-20 pt-24 pb-12 overflow-x-clip overflow-y-hidden"
    >
      <HeroParticles />

      <div className="max-w-6xl w-full mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Side: Bold, Spacious & Easy-to-Read Intro */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="lg:col-span-6 space-y-6 text-left max-w-xl"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-zinc-200 text-xs font-mono backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>ABOUT ME • LEARNING PHASE</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.12]">
            Still learning,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-emerald-400">
              upgrading step by step.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-300/90 leading-relaxed font-normal">
            I&apos;m <span className="text-white font-semibold">Yuvaraj</span>, a B.Sc. Computer
            Science student at KG College of Arts &amp; Science.  I&apos;m focusing on Core CS, OOPs, and
            building real habits one day at a time.
          </p>

          <div className="pt-4 flex flex-wrap gap-x-7 gap-y-3 text-xs sm:text-sm font-mono text-zinc-300 border-t border-white/15">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
              B.Sc. Computer Science
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              Coimbatore, Tamil Nadu
            </span>
            <span className="inline-flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400 shrink-0" />
              Daily Upgrade Mode
            </span>
          </div>
        </motion.div>

        {/* Right Side: Responsive Glassy 4-Card Rummy Fan & Weave Shuffle */}
        <div
          className="lg:col-span-6 w-full flex flex-col items-center justify-center min-h-[340px] sm:min-h-[430px] relative select-none overflow-hidden sm:overflow-visible"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative w-full h-[300px] sm:h-[360px] flex items-center justify-center">
            {rummyCards.map((card, idx) => {
              const Icon = card.icon;
              const target = getCardTransform(idx);

              return (
                <motion.div
                  key={card.id}
                  animate={{
                    x: target.x,
                    y: target.y,
                    rotate: target.rotate,
                    scale: target.scale,
                  }}
                  transition={target.transition}
                  style={{
                    zIndex: target.zIndex,
                    transformOrigin: '50% 95%',
                    background:
                      'linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(16,185,129,0.06) 45%, rgba(255,255,255,0.03) 100%)',
                    boxShadow:
                      '0 20px 45px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.16)',
                  }}
                  className="absolute w-40 sm:w-56 h-60 sm:h-72 rounded-2xl border border-white/15 hover:border-emerald-400/50 p-3.5 sm:p-5 flex flex-col justify-between backdrop-blur-xl cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] sm:text-[10px] font-mono tracking-wider sm:tracking-widest text-emerald-300">
                      {card.tag}
                    </span>
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-300 shrink-0" />
                  </div>

                  <div className="space-y-1 sm:space-y-1.5 my-auto">
                    <h3 className="text-sm sm:text-lg font-bold text-white leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] font-mono text-zinc-300/80">
                      {card.subtitle}
                    </p>
                    <p className="text-[11px] sm:text-xs text-zinc-300/75 leading-snug sm:leading-relaxed pt-0.5 sm:pt-1">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-1.5 sm:pt-2 border-t border-white/10 flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-zinc-400">
                    <span>RUMMY DECK</span>
                    <span className="text-emerald-300">#{card.id}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p className="text-[11px] font-mono text-zinc-500 mt-2">
            {paused
              ? 'Paused on hover • Move cursor out to resume'
              : `Step: ${phase.toUpperCase()} (fan → close → shuffle)`}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;