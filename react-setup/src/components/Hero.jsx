import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Hero = ({ navanimation }) => {
  const cursorGlowRef = useRef(null);
  const hasAnimated = useRef(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Cursor glow tracker
  useEffect(() => {
    const move = (e) => {
      if (cursorGlowRef.current) {
        gsap.to(cursorGlowRef.current, { x: e.clientX, y: e.clientY, duration: 1.2, ease: 'power2.out' });
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  // Fire hero animation only AFTER navbar animation finishes
  useEffect(() => {
    if (!navanimation || hasAnimated.current) return;
    hasAnimated.current = true;

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to('.hero-badge', { opacity: 1, scale: 1, y: 0, duration: 0.6 }, 0)
      .to('.hero-word',  { opacity: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.1 }, 0.2)
      .to('.hero-accent',{ opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'elastic.out(1,0.65)' }, 0.7)
      .to('.hero-sub',   { opacity: 1, y: 0, duration: 0.7 }, 1.1)
      .to('.hero-btn',   { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1 }, 1.4)
      .to('.hero-stat',  { opacity: 1, y: 0, duration: 0.45, stagger: 0.09 }, 1.7)
      .to('.hero-scroll-hint', { opacity: 1, duration: 0.5 }, 2.1);
  }, [navanimation]);

  const hidden = { opacity: 0 };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 py-16 sm:py-24 text-center overflow-hidden">

      <div className="aurora-bg" />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div ref={cursorGlowRef} className="cursor-glow" />
      <div className="grain-overlay" />

      {/* Floating particles */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute rounded-full bg-sky-400/20"
            style={{
              width: `${(i % 3) + 1.5}px`, height: `${(i % 3) + 1.5}px`,
              left: `${(i * 17 + 5) % 100}%`, top: `${(i * 13 + 10) % 100}%`,
              animation: `orb-float-${(i % 3) + 1} ${16 + i * 1.3}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`, opacity: 0.25,
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl w-full space-y-6 sm:space-y-10 relative z-10" style={{ perspective: '1000px' }}>

        {/* Badge */}
        <div
          className="hero-badge inline-flex items-center gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full border border-sky-500/30 bg-sky-500/8 text-sky-400 text-[10px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase badge-pulse"
          style={{ ...hidden, transform: 'scale(0.8) translateY(-10px)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse flex-shrink-0" />
          AI-Powered Daily Routine Builder
        </div>

        {/* Headline */}
        <div style={{ perspective: '800px' }}>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[1.05] tracking-tighter">
            {['Turn', 'Your', 'Goals'].map((word, i) => (
              <span key={i} className="hero-word inline-block mr-[0.18em] sm:mr-[0.22em]"
                style={{ ...hidden, transform: 'translateY(80px) rotateX(-50deg)', transformOrigin: '50% 50% -40px' }}>
                {word}
              </span>
            ))}
            <br className="hidden md:block" />
            <span className="hero-word inline-block mr-[0.18em] sm:mr-[0.22em]"
              style={{ ...hidden, transform: 'translateY(80px) rotateX(-50deg)', transformOrigin: '50% 50% -40px' }}>
              into
            </span>{' '}
            <span className="hero-accent inline-block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 italic"
              style={{ ...hidden, transform: 'translateY(60px) scale(0.88)' }}>
              Daily Action.
            </span>
          </h1>
        </div>

        {/* Sub */}
        <p
          className="hero-sub text-base sm:text-xl md:text-2xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed px-2 sm:px-0"
          style={{ ...hidden, transform: 'translateY(25px)' }}
        >
          Set your goal. Tell us your availability.{' '}
          <span className="text-white font-semibold">RoutineX</span> designs your schedule and delivers it straight to{' '}
          <span className="text-green-400 font-semibold">WhatsApp</span>.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-2 sm:px-0">
          <button
            onClick={() => scrollTo('generate-form')}
            className="hero-btn group relative w-full sm:w-auto px-7 sm:px-10 py-3.5 sm:py-4 bg-sky-600 text-white font-bold text-base sm:text-lg rounded-xl transition-all shadow-2xl shadow-sky-700/30 active:scale-95 overflow-hidden"
            style={{ ...hidden, transform: 'translateY(20px) scale(0.95)' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              Build My Routine
              <span className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
            </span>
          </button>
          <button
            onClick={() => scrollTo('how-it-works')}
            className="hero-btn w-full sm:w-auto px-7 sm:px-10 py-3.5 sm:py-4 bg-white/5 hover:bg-white/10 text-white font-bold text-base sm:text-lg rounded-xl transition-all border border-white/10 hover:border-white/25 active:scale-95"
            style={{ ...hidden, transform: 'translateY(20px) scale(0.95)' }}
          >
            See How It Works
          </button>
        </div>

        {/* Stats */}
        <div className="pt-6 sm:pt-10 border-t border-white/5 grid grid-cols-3 gap-4 sm:gap-6 max-w-[280px] sm:max-w-md mx-auto">
          {[
            { value: 'AI-Crafted', label: 'Timetables' },
            { value: 'WhatsApp',   label: 'Delivery' },
            { value: '100% Free',  label: 'Forever' },
          ].map((s, i) => (
            <div key={i} className="hero-stat text-center" style={{ ...hidden, transform: 'translateY(15px)' }}>
              <div className="text-sm sm:text-lg font-bold text-white leading-tight">{s.value}</div>
              <div className="text-[9px] sm:text-[10px] text-gray-600 uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="hero-scroll-hint absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-gray-600"
        style={hidden}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to explore</span>
        <div className="scroll-bounce w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-sky-400/60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
