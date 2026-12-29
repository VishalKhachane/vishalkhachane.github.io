import { portfolioData } from '../data/portfolioData';
import { downloadVCard } from '../utils/vcard';
import resumePdf from '../assets/Vishal_Khachane_Resume.pdf';
import Logo from './Logo';

const Footer = () => {
  const { personalInfo } = portfolioData;
  const cleanPhone = personalInfo.phone.replace(/[^+\d]/g, '');

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-[#020b1e] via-[#06183a] to-[#0a2350] text-white overflow-hidden">
      {/* Top gradient accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-[#26d0ce] to-[#1a2980]" />

      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 w-80 h-80 bg-[#26d0ce]/10 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-6xl px-4 pt-12 pb-24 lg:pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">

          {/* Brand & Summary */}
          <div className="md:col-span-5 min-w-0 w-full space-y-4">
            <a href="#home" className="inline-block">
              <Logo forceDark={true} />
            </a>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-sm">
              Full Stack .NET Developer crafting scalable enterprise web applications, microservices, and AI-integrated solutions.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Roles &amp; Projects
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 min-w-0 w-full">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-semibold text-slate-200 hover:text-[#26d0ce] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-primary">›</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions & Connect */}
          <div className="md:col-span-4 min-w-0 w-full space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Quick Actions &amp; Connect
            </h4>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={resumePdf}
                download="Vishal_Khachane_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-[#26d0ce] text-white font-bold text-sm shadow-md hover:opacity-95 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
              <button
                type="button"
                onClick={downloadVCard}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Save Contact
              </button>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#0077B5] border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-slate-800 border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={personalInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#25D366] border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 0c-6.627 0-11.996 5.373-11.996 12.001 0 2.115.548 4.186 1.59 5.998l-1.625 5.94 6.081-1.595c1.765.955 3.754 1.458 5.945 1.458 6.625 0 11.997-5.374 11.997-12 0-6.628-5.372-12.002-11.992-12.002zm0 22.06c-1.785 0-3.535-.48-5.068-1.387l-.36-.214-3.766.987.997-3.666-.235-.373c-1.002-1.594-1.528-3.428-1.528-5.347 0-5.551 4.519-10.068 10.071-10.068 5.55 0 10.068 4.517 10.068 10.067s-4.518 10.068-10.069 10.068zm5.525-7.545c-.302-.152-1.791-.884-2.067-.986-.276-.101-.477-.152-.679.151-.201.303-.781.986-.957 1.189-.176.202-.352.227-.654.076-1.545-.776-2.736-1.89-3.771-3.239-.23-.3-.024-.463.128-.614.135-.135.302-.353.453-.531.151-.177.202-.303.303-.504.101-.202.05-.38-.025-.531-.075-.152-.678-1.638-.929-2.242-.244-.59-.492-.51-.678-.519-.176-.01-.378-.01-.58-.01-.202 0-.528.076-.805.379-.276.303-1.055 1.034-1.055 2.522 0 1.488 1.08 2.926 1.232 3.128.151.202 2.133 3.255 5.166 4.563.721.312 1.283.498 1.724.638.724.23 1.384.197 1.9.119.584-.088 1.791-.732 2.043-1.439.252-.707.252-1.313.176-1.439-.075-.127-.276-.202-.579-.353z" />
                </svg>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-primary border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href={`tel:${cleanPhone}`}
                aria-label="Call Now"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-primary border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p className="font-medium text-center sm:text-left">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>{personalInfo.location}</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 font-semibold transition"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
