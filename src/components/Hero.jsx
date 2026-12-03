import React, { useEffect, useState } from 'react';
import HeroParticles from './HeroParticles';
import { ArrowUpRight, Code2, Activity } from 'lucide-react';

export const Hero = () => {
  const [githubData, setGithubData] = useState({ repos: 0, loading: true });

  useEffect(() => {
    const fetchGithubStats = async () => {
      try {
        const res = await fetch('https://api.github.com/users/YOUR_GITHUB_USERNAME');
        const data = await res.json();
        setGithubData({ repos: data.public_repos || 0, loading: false });
      } catch (err) {
        setGithubData({ repos: 14, loading: false });
      }
    };
    fetchGithubStats();
  }, []);

  return (
    <section className="relative w-full max-w-full min-h-[100dvh] bg-[#09090b] text-white flex flex-col justify-center items-center px-4 sm:px-6 md:px-12 pt-20 pb-12 overflow-x-clip">
      <HeroParticles />

      <div className="max-w-4xl w-full mx-auto text-center z-10 space-y-6 sm:space-y-8">
        
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-2 rounded-full bg-zinc-900/90 border border-zinc-800/90 backdrop-blur-md text-zinc-300 text-[11px] sm:text-xs font-mono shadow-2xl max-w-full">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Computer Science Student & Software Developer</span>
          <span className="hidden sm:inline text-zinc-700">|</span>
          <span className="text-emerald-400 font-medium flex items-center gap-1">
            <Activity className="w-3 h-3 animate-pulse shrink-0" /> Live Status
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12]">
          CS Student mastering <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-emerald-400">
            Java, DSA & Web Development.
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light">
          I'm <span className="text-white font-semibold">Yuvaraj</span>. Preparing for software engineering placement roles by solving algorithmic problems in Java and building modern full-stack web applications.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-4 pt-1">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-300">
            <svg className="w-4 h-4 fill-emerald-400 shrink-0" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <span>Public Repos: <strong className="text-white">{githubData.loading ? '...' : githubData.repos}</strong></span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-300">
            <Code2 className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Focus: <strong className="text-white">Java & DSA</strong></span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 w-full">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-semibold text-sm rounded-xl hover:bg-zinc-200 transition-all duration-200 shadow-xl active:scale-95 inline-flex items-center justify-center gap-2"
          >
            Explore Work <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 bg-zinc-900/90 border border-zinc-800 text-zinc-300 font-medium text-sm rounded-xl hover:bg-zinc-800 hover:text-white hover:border-zinc-700 transition-all duration-200 backdrop-blur-md active:scale-95 inline-flex items-center justify-center"
          >
            Get in Touch
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;