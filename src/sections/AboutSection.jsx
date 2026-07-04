import { Icons } from "../components/Icons";
import { EDUCATION, EXPERIENCE } from "../constants";

export const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 max-w-7xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20">
        {/* Experience */}
        <div data-aos="fade-right">
          <div className="inline-block px-3 sm:px-4 py-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 rounded-full mb-6">
            <p className="text-blue-300 text-[10px] sm:text-[11px] font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase">
              Experience
            </p>
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-12 leading-tight">
            Professional <br /> Journey
          </h3>

          <div className="space-y-8 sm:space-y-12">
            <div className="relative pl-6 sm:pl-8 border-l-2 border-blue-500/50">
              <div className="absolute -left-[9px] top-0 w-5 h-5 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.6)]"></div>
              <h4 className="text-lg sm:text-xl font-bold text-white uppercase tracking-tight group-hover:text-blue-400 transition">
                {EXPERIENCE.title}
              </h4>
              <p className="text-slate-400 mb-4 sm:mb-6 text-xs sm:text-sm font-medium">
                {EXPERIENCE.company} | {EXPERIENCE.duration}
              </p>
              <ul className="space-y-3 sm:space-y-4 text-slate-400 text-xs sm:text-sm leading-relaxed">
                {EXPERIENCE.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex gap-3 hover:text-slate-200 transition">
                    <span className="text-blue-400 mt-0.5 shrink-0">
                      <Icons.CheckCircle />
                    </span>
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Education */}
        <div data-aos="fade-left">
          <div className="inline-block px-3 sm:px-4 py-2 bg-purple-600/20 backdrop-blur-md border border-purple-400/30 rounded-full mb-6">
            <p className="text-purple-300 text-[10px] sm:text-[11px] font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase">
              Education
            </p>
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-12 leading-tight">
            Academic <br /> Foundation
          </h3>
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/15 p-6 sm:p-8 md:p-12 rounded-2xl md:rounded-[30px] hover:bg-slate-900/60 hover:border-blue-500/30 transition duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/20 group">
            <h4 className="text-xl sm:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition">
              {EDUCATION.degree}
            </h4>
            <p className="text-blue-400 font-medium mb-6 sm:mb-10 group-hover:text-blue-300 transition text-sm sm:text-base">
              {EDUCATION.location} | {EDUCATION.duration}
            </p>
            <div className="space-y-4 sm:space-y-6 text-xs sm:text-sm text-slate-400">
              {EDUCATION.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className={`p-4 sm:p-6 bg-gradient-to-r ${
                    idx === 0
                      ? "from-blue-600/10 to-cyan-600/10 border-blue-400/20 hover:border-blue-400/50 hover:bg-blue-600/20"
                      : "from-purple-600/10 to-pink-600/10 border-purple-400/20 hover:border-purple-400/50 hover:bg-purple-600/20"
                  } backdrop-blur-lg rounded-lg sm:rounded-2xl border transition duration-300 group/item`}
                >
                  <span
                    className={`${
                      idx === 0 ? "text-blue-300" : "text-purple-300"
                    } font-bold block mb-2 text-[10px] uppercase tracking-widest group-hover/item:text-blue-200 transition`}
                  >
                    {idx === 0 ? "Core Fundamentals" : "Modern Stack"}
                  </span>
                  <p className="text-slate-300 group-hover/item:text-slate-200 transition">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
