import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section-padding bg-white dark:bg-darklight">
      <div className="container mx-auto max-w-6xl px-4">

        <div className="text-center mb-8 md:mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase mb-3">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#26d0ce]">
              Projects
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-[#26d0ce] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto text-base sm:text-lg">
            Scalable, real-world enterprise applications built with modern .NET, cloud, and AI technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projects.map((project, idx) => (
            <article
              key={idx}
              className="group bg-section dark:bg-darkmode border border-border dark:border-dark_border rounded-2xl p-6 sm:p-8 hover:border-primary/50 hover:-translate-y-1.5 hover:shadow-deatail_shadow transition-all duration-300 flex flex-col h-full relative overflow-hidden"
            >
              {/* Top subtle accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-[#26d0ce] opacity-75 group-hover:opacity-100 transition-opacity" />

              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <h3 className="font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <span className="text-xs font-bold px-3 py-1 bg-white dark:bg-darklight text-slate-700 dark:text-slate-200 border border-border dark:border-dark_border rounded-full flex items-center gap-1.5 shrink-0">
                  <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {project.duration}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary dark:bg-primary/20 dark:text-SkyBlueMist rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="text-slate-700 dark:text-slate-200 font-medium mb-5 text-sm sm:text-base leading-relaxed">
                {project.desc}
              </p>

              <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700/80">
                <ul className="space-y-2">
                  {project.points.map((point, pIdx) => (
                    <li key={pIdx} className="text-sm text-slate-700 dark:text-slate-200 font-medium flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-primary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
