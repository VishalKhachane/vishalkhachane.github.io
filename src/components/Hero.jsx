import { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { downloadVCard } from '../utils/vcard';
import resumePdf from '../assets/Vishal_Khachane_Resume.pdf';

const TYPED_ROLES = [
  'Full Stack .NET Developer',
  'AI Integration Engineer',
  'ASP.NET Core & React Architect',
  'Cloud & Microservices Developer',
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(TYPED_ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPED_ROLES[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentRole.length) {
            setCharIndex((prev) => prev + 1);
          } else {
            setIsDeleting(true);
          }
        } else if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % TYPED_ROLES.length);
        }
      },
      !isDeleting && charIndex === currentRole.length
        ? 1800
        : isDeleting
        ? 40
        : 70
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const typedText = TYPED_ROLES[roleIndex].slice(0, charIndex);
  return (
    <section
      id="home"
      className="relative pt-24 pb-10 md:pt-36 md:pb-20 bg-gradient-to-b from-slate-50 via-white to-white dark:from-darklight dark:via-darkmode dark:to-darkmode transition-colors duration-300 overflow-hidden"
    >
      {/* Subtle engineering grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(#2F73F2 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="container mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        {/* Text Content */}
        <div className="lg:col-span-7 min-w-0 w-full space-y-5 sm:space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <div className="inline-flex flex-wrap justify-center gap-2 items-center bg-emerald-50 dark:bg-emerald-950/50 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-emerald-200 dark:border-emerald-700/60 shadow-sm max-w-full">
            <span className="w-2.5 h-2.5 rounded-full bg-success shadow-[0_0_8px_rgba(60,210,120,0.7)] animate-pulse shrink-0" />
            <span className="font-bold text-emerald-900 dark:text-emerald-200 text-[11px] sm:text-sm tracking-wide uppercase">
              Open to Full Stack .NET Opportunities
            </span>
          </div>

          <h1 className="w-full text-slate-900 dark:text-white font-extrabold text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.15] tracking-tight break-words">
            Hi, I&apos;m{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#26d0ce] to-[#1a2980] animate-text-gradient">
              Vishal Khachane
            </span>
          </h1>

          {/* Typewriter Role Line (fixed min-height prevents layout jump) */}
          <div className="min-h-[2rem] sm:min-h-[2.5rem] flex items-center justify-center lg:justify-start">
            <p className="text-lg sm:text-2xl md:text-[1.65rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#26d0ce]">
              {typedText}
              <span className="inline-block w-[2px] h-5 sm:h-6 bg-primary ml-1 align-middle animate-pulse" />
            </p>
          </div>

          <p className="text-slate-700 dark:text-slate-200 text-base sm:text-lg md:text-xl font-medium max-w-xl leading-relaxed">
            {portfolioData.personalInfo.heroDescription}
          </p>

          {/* Primary CTAs */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center lg:justify-start items-center gap-2.5 sm:gap-3 w-full sm:w-auto pt-1">
            <a
              href="#projects"
              className="col-span-2 sm:col-span-1 w-full sm:w-auto justify-center py-3 px-5 bg-gradient-to-r from-primary to-[#26d0ce] text-white font-bold rounded-xl hover:shadow-xl active:scale-[0.98] transition-all duration-300 shadow-lg shadow-primary/25 flex items-center gap-2 text-sm sm:text-base"
            >
              View My Work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href={resumePdf}
              download="Vishal_Khachane_Resume.pdf"
              className="col-span-2 sm:col-span-1 w-full sm:w-auto justify-center py-3 px-5 bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white font-bold rounded-xl hover:shadow-xl active:scale-[0.98] transition-all duration-300 shadow-lg shadow-indigo-500/25 inline-flex items-center gap-2 text-sm sm:text-base"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto text-center py-2.5 px-4 bg-white dark:bg-darklight text-slate-900 dark:text-white font-bold border border-slate-300 dark:border-slate-600 rounded-xl hover:border-primary hover:text-primary dark:hover:border-primary active:scale-[0.98] transition duration-300 shadow-sm text-sm sm:text-base"
            >
              Contact Me
            </a>
            <button
              type="button"
              onClick={downloadVCard}
              className="w-full sm:w-auto justify-center py-2.5 px-4 bg-white dark:bg-darklight text-slate-900 dark:text-white font-bold border border-slate-300 dark:border-slate-600 rounded-xl hover:border-primary hover:text-primary dark:hover:border-primary active:scale-[0.98] transition duration-300 shadow-sm inline-flex items-center gap-1.5 text-sm sm:text-base"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              Save Contact
            </button>
          </div>

          {/* Hiring-Manager Quick-Scan Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-lg pt-4 border-t border-slate-200 dark:border-slate-800">
            {portfolioData.stats.map((stat, idx) => (
              <div key={idx} className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-extrabold text-primary">
                  {stat.number}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Image Content */}
        <div className="lg:col-span-5 min-w-0 w-full relative flex items-center justify-center order-1 lg:order-2 py-2 sm:py-4">
          <div className="relative w-40 h-40 sm:w-60 sm:h-60 md:w-[280px] md:h-[280px]">
            {/* Rotating creative tech orbit ring */}
            <div className="absolute -inset-2.5 sm:-inset-4 rounded-full border-2 border-dashed border-primary/30 dark:border-primary/40 animate-spin-slow pointer-events-none" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-[#26d0ce] p-1.5 shadow-[0_20px_50px_rgba(47,115,242,0.28)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-darklight">
                <img
                  src="/profile.jpeg"
                  alt={portfolioData.personalInfo.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Tech Stack Badges */}
            <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-11 h-11 sm:w-14 sm:h-14 bg-white dark:bg-darklight rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-center p-2 sm:p-2.5 animate-[float_4s_ease-in-out_infinite]">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" alt="C#" className="w-full h-full object-contain" />
            </div>
            <div className="absolute bottom-4 -left-3 sm:bottom-8 sm:-left-6 w-11 h-11 sm:w-13 sm:h-13 bg-white dark:bg-darklight rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-center p-2 sm:p-2.5 animate-[float_5s_ease-in-out_0.5s_infinite]">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <div className="absolute top-1/2 -right-3 sm:-right-7 w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-darklight rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-center p-2 animate-[float_6s_ease-in-out_1s_infinite]">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" alt="Angular" className="w-full h-full object-contain" />
            </div>
            <div className="absolute -top-2 left-3 sm:-top-3 sm:left-6 w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-darklight rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-center p-2 animate-[float_4.5s_ease-in-out_0.2s_infinite]">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg" alt=".NET" className="w-full h-full object-contain" />
            </div>
            <div className="absolute -bottom-2 right-2 sm:right-4 w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-darklight rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-center p-2 animate-[float_5.5s_ease-in-out_0.8s_infinite]">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg" alt="SQL Server" className="w-full h-full object-contain" />
            </div>
            {/* AI Icon Badge */}
            <div
              className="absolute top-1/2 -left-3 sm:-left-7 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-darklight rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-center p-1.5 sm:p-2 animate-[float_4.8s_ease-in-out_0.4s_infinite]"
              title="AI Integrations (OpenAI & Gemini)"
            >
              <svg className="w-full h-full" viewBox="0 0 24 24" fill="none">
                <defs>
                  <linearGradient id="aiChipGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2F73F2" />
                    <stop offset="100%" stopColor="#26d0ce" />
                  </linearGradient>
                </defs>
                <rect x="6" y="6" width="12" height="12" rx="3" stroke="url(#aiChipGrad)" strokeWidth="1.8" />
                <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke="url(#aiChipGrad)" strokeWidth="1.8" strokeLinecap="round" />
                <text x="12" y="14.2" textAnchor="middle" fill="url(#aiChipGrad)" fontSize="6.5" fontWeight="800" fontFamily="Inter, sans-serif">AI</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
