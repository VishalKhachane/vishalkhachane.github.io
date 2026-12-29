import { useState, useEffect } from 'react';

const SplashScreen = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('vk_splash_seen');
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem('vk_splash_seen', '1');

    const fadeTimer = setTimeout(() => setFading(true), 650);
    const removeTimer = setTimeout(() => setVisible(false), 1000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#020b1e] via-[#081738] to-[#102D47] text-white transition-opacity duration-350 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-primary/25 blur-3xl animate-pulse" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Animated App Emblem */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#102D80] via-primary to-[#26d0ce] flex items-center justify-center shadow-[0_12px_40px_rgba(47,115,242,0.5)] mb-5 animate-bounce">
          <span className="font-mono font-extrabold text-2xl tracking-tighter text-white">
            &lt;V/&gt;
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1">
          Vishal <span className="text-[#26d0ce]">Khachane</span>
        </h2>
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-300 mb-6">
          Full Stack .NET Developer
        </p>

        {/* Smooth loading progress bar */}
        <div className="w-44 h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-primary to-[#26d0ce] animate-splash-progress" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
