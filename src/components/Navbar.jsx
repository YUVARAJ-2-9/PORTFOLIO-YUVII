import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar = ({ activeIndex, setActiveIndex }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', index: 0 },
    { name: 'About', index: 1 },
    { name: 'Skills', index: 2 },
    { name: 'Projects', index: 3 },
    { name: 'Services', index: 4 },
    { name: 'Achievements', index: 5 },
    { name: 'Contact', index: 6 },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#09090b]/80 backdrop-blur-md border-b border-zinc-800/80 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <button
          onClick={() => setActiveIndex(0)}
          className="text-base font-bold font-mono tracking-tight text-white hover:text-emerald-400 transition-colors"
        >
          &lt;Yuvaraj <span className="text-emerald-400">/&gt;</span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-mono text-zinc-400">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => setActiveIndex(link.index)}
              className={`transition-colors py-1 relative ${
                activeIndex === link.index
                  ? 'text-emerald-400 font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-emerald-400'
                  : 'hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-400 hover:text-white focus:outline-none"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#09090b] border-b border-zinc-800 p-6 flex flex-col gap-4 font-mono text-xs text-zinc-300 shadow-2xl">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                setActiveIndex(link.index);
                setIsOpen(false);
              }}
              className={`text-left py-1 transition-colors ${
                activeIndex === link.index ? 'text-emerald-400 font-bold' : 'hover:text-emerald-400'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;