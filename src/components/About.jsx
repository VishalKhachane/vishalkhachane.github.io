import { portfolioData } from '../data/portfolioData';
import resumePdf from '../assets/Vishal_Khachane_Resume.pdf';

const About = () => {
  const { personalInfo } = portfolioData;

  const infoItems = [
    { label: 'Full Name', value: personalInfo.name, icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { label: 'Current Role', value: 'Associate Application Developer (.NET)', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { label: 'Experience', value: `${personalInfo.experienceYears} Years`, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { label: 'Location', value: personalInfo.location, icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
    { label: 'Email', value: personalInfo.email, link: `mailto:${personalInfo.email}`, icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { label: 'WhatsApp / Call', value: 'Chat on WhatsApp', link: personalInfo.socials.whatsapp, icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
  ];

  return (
    <section id="about" className="section-padding bg-section dark:bg-darkmode">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left: Profile Snapshot Cards */}
          <div className="lg:col-span-6 min-w-0 w-full order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoItems.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-darklight p-5 rounded-2xl shadow-service border border-border dark:border-dark_border hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex shrink-0 items-center justify-center text-primary">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        {item.label}
                      </p>
                      {item.link ? (
                        <a
                          href={item.link}
                          target={item.link.startsWith('http') ? '_blank' : undefined}
                          rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className={`text-slate-900 dark:text-white font-bold text-sm sm:text-[15px] hover:text-primary transition-colors block ${
                            item.label === 'Email' ? 'break-all' : 'break-words'
                          }`}
                          title={item.value}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-slate-900 dark:text-white font-bold text-sm sm:text-base break-words" title={item.value}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Executive Summary */}
          <div className="lg:col-span-6 min-w-0 w-full order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase mb-3">
              Who I Am
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
              About{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#26d0ce]">
                Me
              </span>
            </h2>
            <div className="w-14 h-1 bg-gradient-to-r from-primary to-[#26d0ce] rounded-full mb-6" />

            <div className="space-y-4 text-slate-700 dark:text-slate-200 text-base sm:text-lg leading-relaxed">
              {personalInfo.about.map((paragraph, idx) => (
                <p key={idx} dangerouslySetInnerHTML={{ __html: paragraph }} />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={resumePdf}
                download="Vishal_Khachane_Resume.pdf"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-[#26d0ce] text-white font-bold py-3 px-7 rounded-xl shadow-md hover:shadow-lg hover:opacity-95 transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 bg-white dark:bg-darklight text-slate-900 dark:text-white border border-slate-300 dark:border-slate-600 font-bold py-3 px-6 rounded-xl hover:border-primary hover:text-primary transition"
              >
                View Career Timeline
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
