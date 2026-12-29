import { useState, useEffect } from 'react';
import Logo from './Logo';
import { usePwaInstall } from '../hooks/usePwaInstall';

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState('light');
  const { isInstalled, installApp, installNotice, clearNotice } = usePwaInstall();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Profile', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY >= 80);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-primary via-[#26d0ce] to-indigo-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed h-16 md:h-20 top-0 z-40 w-full transition-all duration-300 backdrop-blur-md border-b ${
          sticky
            ? 'shadow-md bg-white/95 dark:bg-darklight/95 border-slate-200/80 dark:border-slate-800/80'
            : 'bg-white/90 dark:bg-darkmode/90 border-slate-200/50 dark:border-slate-800/50'
        }`}
      >
      <div className="container mx-auto max-w-6xl h-full flex items-center justify-between px-4 sm:px-6">
        <a href="#home">
          <Logo />
        </a>
        
        <nav className="hidden lg:flex grow items-center justify-center gap-6">
          {navLinks.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className={`font-semibold text-base transition-colors hover:text-primary ${
                !sticky ? 'text-midnight_text dark:text-white' : 'text-midnight_text dark:text-white'
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>
        
        <div className="flex items-center gap-2 sm:gap-4">
          {!isInstalled && (
            <button
              type="button"
              onClick={installApp}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-primary to-[#26d0ce] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:opacity-95 active:scale-95 transition-all"
              title="Install Portfolio App"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Install</span>
              <span className="hidden sm:inline">App</span>
            </button>
          )}

          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center duration-300 dark:text-white"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 16 16" className="h-6 w-6 text-white" fill="currentColor">
                <path d="M4.50663 3.2267L3.30663 2.03337L2.36663 2.97337L3.55996 4.1667L4.50663 3.2267ZM2.66663 7.00003H0.666626V8.33337H2.66663V7.00003ZM8.66663 0.366699H7.33329V2.33337H8.66663V0.366699V0.366699ZM13.6333 2.97337L12.6933 2.03337L11.5 3.2267L12.44 4.1667L13.6333 2.97337ZM11.4933 12.1067L12.6866 13.3067L13.6266 12.3667L12.4266 11.1734L11.4933 12.1067ZM13.3333 7.00003V8.33337H15.3333V7.00003H13.3333ZM7.99996 3.6667C5.79329 3.6667 3.99996 5.46003 3.99996 7.6667C3.99996 9.87337 5.79329 11.6667 7.99996 11.6667C10.2066 11.6667 12 9.87337 12 7.6667C12 5.46003 10.2066 3.6667 7.99996 3.6667ZM7.33329 14.9667H8.66663V13H7.33329V14.9667ZM2.36663 12.36L3.30663 13.3L4.49996 12.1L3.55996 11.16L2.36663 12.36Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 23 23" className="h-8 w-8 text-midnight_text" fill="currentColor">
                <path d="M16.6111 15.855C17.591 15.1394 18.3151 14.1979 18.7723 13.1623C16.4824 13.4065 14.1342 12.4631 12.6795 10.4711C11.2248 8.47905 11.0409 5.95516 11.9705 3.84818C10.8449 3.9685 9.72768 4.37162 8.74781 5.08719C5.7759 7.25747 5.12529 11.4308 7.29558 14.4028C9.46586 17.3747 13.6392 18.0253 16.6111 15.855Z" />
              </svg>
            )}
          </button>
          

          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            className="block lg:hidden p-2 rounded-lg"
            aria-label="Toggle mobile menu"
          >
            <span className={`block w-6 h-0.5 bg-midnight_text dark:bg-white transition-all ${navbarOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-midnight_text dark:bg-white mt-1.5 transition-all ${navbarOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-midnight_text dark:bg-white mt-1.5 transition-all ${navbarOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Menu Backdrop (outside header so backdrop-blur doesn't clip fixed drawer) */}
    <div
      className={`lg:hidden fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 transition-opacity duration-300 ${
        navbarOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}
      onClick={() => setNavbarOpen(false)}
    />

    {/* Solid Opaque Mobile Menu Drawer */}
    <aside
      className={`lg:hidden fixed top-0 right-0 h-screen w-[290px] max-w-[85vw] bg-white dark:bg-[#081738] text-slate-900 dark:text-white shadow-2xl border-l border-slate-200 dark:border-slate-700 z-50 transition-all duration-300 ease-out transform flex flex-col ${
        navbarOpen ? 'translate-x-0 visible' : 'translate-x-full invisible pointer-events-none'
      }`}
      aria-label="Mobile Navigation"
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081738]">
        <Logo />
        <button
          onClick={() => setNavbarOpen(false)}
          className="text-slate-700 dark:text-white p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary transition-colors"
          aria-label="Close mobile menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto flex flex-col p-6 space-y-2 bg-white dark:bg-[#081738]">
        {navLinks.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="font-bold text-base text-slate-900 dark:text-white hover:text-primary dark:hover:text-[#26d0ce] hover:bg-slate-50 dark:hover:bg-slate-800/70 px-4 py-3 rounded-xl transition-all flex items-center justify-between"
            onClick={() => setNavbarOpen(false)}
          >
            <span>{item.name}</span>
            <span className="text-primary text-sm">›</span>
          </a>
        ))}

        {!isInstalled && (
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setNavbarOpen(false);
                installApp();
              }}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-[#26d0ce] text-white font-bold text-base shadow-md hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Install App
            </button>
          </div>
        )}
      </nav>
    </aside>

    {installNotice && (
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-[90%] bg-midnight_text dark:bg-darklight text-white px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center justify-between gap-3 text-sm font-medium">
        <span>{installNotice}</span>
        <button
          type="button"
          onClick={clearNotice}
          className="text-white/70 hover:text-white shrink-0 font-bold"
          aria-label="Close notice"
        >
          ✕
        </button>
      </div>
    )}
    </>
  );
};

export default Header;
