import { Icons } from "../components/Icons";
import { PROJECTS } from "../constants/projects";

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-20 gap-4 md:gap-8">
          <div>
            <h2 className="text-[10px] sm:text-[11px] font-bold text-blue-500 tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6">
              Portfolio
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Featured Projects
            </h3>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {PROJECTS.map((proj, idx) => (
            <div
              key={idx}
              className="group bg-slate-900/30 backdrop-blur-xl border border-white/15 rounded-2xl md:rounded-[30px] p-6 sm:p-8 md:p-10 hover:bg-slate-800/50 transition-all duration-500 relative overflow-hidden transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/30"
              data-aos="fade-up"
            >
              <div
                className={`absolute top-0 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-br ${proj.color} rounded-full -mr-16 sm:-mr-20 -mt-16 sm:-mt-20 blur-2xl md:blur-3xl opacity-20 group-hover:opacity-40 transition duration-500`}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 rounded-2xl md:rounded-[30px]"></div>
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-32 sm:h-40 md:h-48 object-cover rounded-lg md:rounded-[20px] mb-6 sm:mb-8 transform group-hover:scale-110 transition duration-500 origin-center border border-white/10"
              />
              <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition line-clamp-2">
                {proj.title}
              </h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-10 group-hover:text-slate-300 transition line-clamp-3">
                {proj.desc}
              </p>
              <div className="flex justify-between items-center border-t border-white/10 pt-4 sm:pt-6">
                <span
                  className={`text-[8px] sm:text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r ${proj.color} uppercase tracking-[0.15em] sm:tracking-[0.2em] line-clamp-1`}
                >
                  {proj.tag}
                </span>
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 group-hover:text-blue-400 cursor-pointer transition duration-300 transform group-hover:translate-x-1 group-hover:scale-125 shrink-0"
                >
                  <Icons.ExternalLink />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
