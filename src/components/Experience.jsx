import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="section-padding bg-section dark:bg-darkmode">
      <div className="container mx-auto max-w-5xl px-4">

        <div className="text-center mb-8 md:mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase mb-3">
            Career Path
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Experience &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#26d0ce]">
              Education
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-[#26d0ce] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-base sm:text-lg font-medium">
            A track record of continuous growth and impactful contributions in enterprise software engineering.
          </p>
        </div>

        <div className="flex flex-col gap-10">

          {/* Work Experience Timeline */}
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-5 flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
              <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              Work Experience
            </h3>

            <div className="relative pl-5 sm:pl-8 border-l-2 border-primary/25 space-y-5">
              {experience.map((exp, idx) => {
                const isCurrent = exp.period.toLowerCase().includes('present');
                return (
                  <div key={idx} className="relative">
                    {/* Timeline dot */}
                    <span
                      className={`absolute -left-[29px] sm:-left-[41px] top-6 w-4 h-4 rounded-full border-4 border-white dark:border-darkmode ${
                        isCurrent ? 'bg-success shadow-[0_0_0_4px_rgba(60,210,120,0.2)]' : 'bg-primary'
                      }`}
                    />

                    <div className="bg-white dark:bg-darklight p-5 sm:p-8 rounded-2xl shadow-service border border-border dark:border-dark_border hover:border-primary/40 hover:shadow-md transition-all">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100 dark:border-slate-800">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5 mb-1">
                            <h4 className="font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                              {exp.role}
                            </h4>
                            {isCurrent && (
                              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60">
                                Current
                              </span>
                            )}
                          </div>
                          <span className="font-bold text-base sm:text-lg text-primary">
                            {exp.company}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-full border border-slate-200 dark:border-slate-700 w-fit shrink-0">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="space-y-2.5">
                        {exp.points.map((point, pIdx) => (
                          <li key={pIdx} className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium flex gap-3 leading-relaxed">
                            <span className="text-primary font-extrabold shrink-0">▸</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-5 flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
              <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </span>
              Education
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-darklight p-6 rounded-2xl shadow-service border border-border dark:border-dark_border hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                        </svg>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-full border border-slate-200 dark:border-slate-700">
                        {edu.year}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-lg text-slate-900 dark:text-white mb-1.5">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                      {edu.institute}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Banner */}
            <div className="mt-8 md:mt-10 bg-gradient-to-r from-[#081738] via-[#102D47] to-primary rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h4 className="text-2xl sm:text-3xl font-extrabold mb-2">
                  Ready to build something amazing?
                </h4>
                <p className="text-white/90 text-base sm:text-lg font-medium max-w-2xl">
                  Looking for an experienced Full Stack .NET Developer for your engineering team or project? Let&apos;s connect.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 shrink-0">
                <a
                  href={`mailto:${portfolioData.personalInfo.email}`}
                  className="flex items-center justify-center gap-2 bg-white text-slate-900 font-bold py-3 px-6 rounded-xl hover:bg-slate-100 transition shadow-md text-sm sm:text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email Me
                </a>
                <a
                  href={portfolioData.personalInfo.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-xl hover:bg-[#20b958] transition shadow-md text-sm sm:text-base"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.031 0c-6.627 0-11.996 5.373-11.996 12.001 0 2.115.548 4.186 1.59 5.998l-1.625 5.94 6.081-1.595c1.765.955 3.754 1.458 5.945 1.458 6.625 0 11.997-5.374 11.997-12 0-6.628-5.372-12.002-11.992-12.002zm0 22.06c-1.785 0-3.535-.48-5.068-1.387l-.36-.214-3.766.987.997-3.666-.235-.373c-1.002-1.594-1.528-3.428-1.528-5.347 0-5.551 4.519-10.068 10.071-10.068 5.55 0 10.068 4.517 10.068 10.067s-4.518 10.068-10.069 10.068zm5.525-7.545c-.302-.152-1.791-.884-2.067-.986-.276-.101-.477-.152-.679.151-.201.303-.781.986-.957 1.189-.176.202-.352.227-.654.076-1.545-.776-2.736-1.89-3.771-3.239-.23-.3-.024-.463.128-.614.135-.135.302-.353.453-.531.151-.177.202-.303.303-.504.101-.202.05-.38-.025-.531-.075-.152-.678-1.638-.929-2.242-.244-.59-.492-.51-.678-.519-.176-.01-.378-.01-.58-.01-.202 0-.528.076-.805.379-.276.303-1.055 1.034-1.055 2.522 0 1.488 1.08 2.926 1.232 3.128.151.202 2.133 3.255 5.166 4.563.721.312 1.283.498 1.724.638.724.23 1.384.197 1.9.119.584-.088 1.791-.732 2.043-1.439.252-.707.252-1.313.176-1.439-.075-.127-.276-.202-.579-.353z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
