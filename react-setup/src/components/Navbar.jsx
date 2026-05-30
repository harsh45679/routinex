import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const Navbar = ({ setanimation, introPlayed }) => {
  const logoRef = useRef(null);
  const hasAnimated = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!introPlayed || hasAnimated.current) return;
    hasAnimated.current = true;

    gsap.set(logoRef.current, { y: -40, opacity: 0 });
    gsap.set(".nav-item", { y: -30, opacity: 0 });

    const tl = gsap.timeline({ onComplete: () => setanimation(true) });
    tl.to(logoRef.current, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" });
    tl.to(".nav-item", { y: 0, opacity: 1, duration: 0.3, stagger: 0.07, ease: "power2.out" }, "-=0.05");
  }, [introPlayed]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="w-full relative z-50">
      <div className="h-16 sm:h-20 flex justify-between items-center px-4 md:px-10">

        <h1
          ref={logoRef}
          style={{ opacity: 0 }}
          className="font-bold text-xl md:text-2xl cursor-pointer text-white"
        >
          RoutineX
        </h1>

        {/* ── Desktop nav ── */}
        <div className="hidden md:flex gap-6 lg:gap-10 items-center">
          {[
            { label: "How it works", id: "how-it-works" },
            { label: "Features",     id: "features" },
            { label: "About Us",     id: "about-us" },
            { label: "Contact Us",   id: "contact-us" },
          ].map(({ label, id }) => (
            <h2
              key={id}
              onClick={() => scrollTo(id)}
              style={{ opacity: 0 }}
              className="nav-item cursor-pointer text-white hover:text-sky-400 transition-colors text-sm lg:text-base"
            >
              {label}
            </h2>
          ))}
          <div
            style={{ opacity: 0 }}
            className="nav-item bg-sky-700 h-9 lg:h-10 w-32 lg:w-40 flex justify-center items-center rounded-md hover:bg-sky-600 transition-colors"
          >
            <button onClick={() => scrollTo("generate-form")} className="text-white font-semibold text-base lg:text-lg">
              Get Started
            </button>
          </div>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="md:hidden nav-item flex flex-col justify-center items-center gap-[5px] w-9 h-9"
          style={{ opacity: 0 }}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[2px] bg-white transition-all duration-250 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all duration-250 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all duration-250 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* ── Mobile dropdown ── */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/96 backdrop-blur-xl border-b border-white/8 px-5 py-5 flex flex-col gap-1 z-50">
          {[
            { label: "How it works", id: "how-it-works" },
            { label: "Features",     id: "features" },
            { label: "About Us",     id: "about-us" },
            { label: "Contact Us",   id: "contact-us" },
          ].map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-white text-left text-base font-medium hover:text-sky-400 transition-colors py-3 border-b border-white/5 last:border-0"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("generate-form")}
            className="mt-3 w-full py-3 bg-sky-700 hover:bg-sky-600 text-white font-bold rounded-xl transition-colors"
          >
            Get Started
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
