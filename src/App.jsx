import React, { useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const isScrolling = useRef(false);
  const touchStartY = useRef(0);

  const sections = [
    { id: 'hero', name: 'Home', component: <Hero /> },
    { id: 'about', name: 'About', component: <About /> },
    { id: 'skills', name: 'Skills', component: <Skills /> },
    { id: 'projects', name: 'Projects', component: <Projects /> },
    { id: 'services', name: 'Services', component: <Services /> },
    { id: 'achievements', name: 'Achievements', component: <Achievements /> },
    { id: 'contact', name: 'Contact', component: <Contact /> },
  ];

  // Mouse Wheel Navigation Trigger
  const handleWheel = (e) => {
    if (isScrolling.current) return;

    if (e.deltaY > 20) {
      if (activeIndex < sections.length - 1) {
        isScrolling.current = true;
        setActiveIndex((prev) => prev + 1);
        setTimeout(() => { isScrolling.current = false; }, 750);
      }
    } else if (e.deltaY < -20) {
      if (activeIndex > 0) {
        isScrolling.current = true;
        setActiveIndex((prev) => prev - 1);
        setTimeout(() => { isScrolling.current = false; }, 750);
      }
    }
  };

  // Mobile Touch Swipe Navigation Trigger
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (isScrolling.current) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;

    if (diff > 35) {
      if (activeIndex < sections.length - 1) {
        isScrolling.current = true;
        setActiveIndex((prev) => prev + 1);
        setTimeout(() => { isScrolling.current = false; }, 750);
      }
    } else if (diff < -35) {
      if (activeIndex > 0) {
        isScrolling.current = true;
        setActiveIndex((prev) => prev - 1);
        setTimeout(() => { isScrolling.current = false; }, 750);
      }
    }
  };

  return (
    <div
      className="h-screen w-screen overflow-hidden bg-[#09090b] text-white fixed inset-0 select-none"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Navbar Connected to State */}
      <Navbar activeIndex={activeIndex} setActiveIndex={setActiveIndex} />

      {/* Fullscreen Pages Container with Layered Slide & Scale Effect */}
      <div className="relative w-full h-full">
        {sections.map((sec, idx) => {
          let transformStyle = '';
          let opacityStyle = 0;
          let zIndexStyle = 0;

          if (idx === activeIndex) {
            // Current Active Page
            transformStyle = 'translateY(0%) scale(1)';
            opacityStyle = 1;
            zIndexStyle = 20;
          } else if (idx < activeIndex) {
            // Past Pages (Slides UP & Scales Down)
            transformStyle = 'translateY(-100%) scale(0.92)';
            opacityStyle = 0;
            zIndexStyle = 10;
          } else {
            // Future Pages (Slides DOWN & Waits)
            transformStyle = 'translateY(100%) scale(0.92)';
            opacityStyle = 0;
            zIndexStyle = 10;
          }

          return (
            <div
              key={sec.id}
              className="absolute inset-0 w-full h-full flex items-center justify-center transition-all duration-750 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: transformStyle,
                opacity: opacityStyle,
                zIndex: zIndexStyle,
                pointerEvents: idx === activeIndex ? 'auto' : 'none',
              }}
            >
              <div className="w-full h-full overflow-y-auto">
                {sec.component}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;