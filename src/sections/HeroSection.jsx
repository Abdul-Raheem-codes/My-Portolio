import { Icons } from "../components/Icons";
import { downloadHTMLCV } from "../utils/cvDownload";

export const HeroSection = () => {
  return (
    <>
      {/* --- HERO SECTION --- */}
      <section className="relative pt-28 sm:pt-40 md:pt-48 pb-20 sm:pb-32 md:pb-40 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-blue-600/15 rounded-full blur-[80px] sm:blur-[150px] -z-10 animate-pulse"></div>
        <div
          className="absolute bottom-0 right-1/4 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-600/15 rounded-full blur-[80px] sm:blur-[150px] -z-10 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16 lg:gap-20">
          <div
            className="flex-1 text-center md:text-left gap-6 w-full"
            data-aos="fade-up"
          >
            <div className="inline-block px-3 sm:px-4 py-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 rounded-full mb-6">
              <p className="text-blue-300 font-mono tracking-[0.3em] text-[10px] sm:text-xs font-bold">
                ✨ Available for Freelance Projects
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.0] sm:leading-[0.95] mb-6 sm:mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-purple-300 to-blue-400">
              FRONTEND <br />
              DEVELOPER
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 mb-8 sm:mb-12 max-w-xl leading-relaxed font-light mx-auto md:mx-0">
              Crafting high-performance React applications with pixel-perfect
              UIs, seamless API integration, and exceptional user experiences.
              Based in Bahawalpur.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-4 sm:gap-6">
              <a
                href="#projects"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-lg sm:rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/40 backdrop-blur-sm tracking-wider text-xs sm:text-sm border border-blue-400/20 text-center"
              >
                VIEW PROJECTS
              </a>
              <button
                onClick={downloadHTMLCV}
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-purple-400/50 bg-purple-600/10 backdrop-blur-md rounded-lg sm:rounded-xl hover:bg-purple-600/20 hover:border-purple-300 transition-all duration-300 transform hover:scale-105 tracking-wider text-xs sm:text-sm hover:text-purple-200 text-purple-300 font-bold cursor-pointer text-center"
              >
                DOWNLOAD CV
              </button>
              <div className="flex items-center justify-center md:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
                <a
                  href="https://github.com/Abdul-Raheem-codes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 sm:p-4 border border-blue-400/30 rounded-full hover:bg-blue-600/40 hover:border-blue-300 transition-all duration-300 hover:text-blue-300 transform hover:scale-120 backdrop-blur-sm bg-blue-600/10"
                >
                  <Icons.Github />
                </a>
                <a
                  href="mailto:abdulraheem.codes@gmail.com"
                  className="p-3 sm:p-4 border border-purple-400/30 rounded-full hover:bg-purple-600/40 hover:border-purple-300 transition-all duration-300 hover:text-purple-300 transform hover:scale-120 backdrop-blur-sm bg-purple-600/10"
                >
                  <Icons.Mail />
                </a>
              </div>
            </div>
          </div>

          {/* Picture Section */}
          <div className="hidden md:flex flex-1 justify-center" data-aos="zoom-in-left">
            <div className="relative w-64 sm:w-72 md:w-80 h-80 sm:h-96 md:h-[480px] bg-slate-900/40 backdrop-blur-xl border border-white/15 rounded-2xl sm:rounded-3xl md:rounded-[40px] flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition duration-700 group transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/30">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl sm:rounded-3xl md:rounded-[40px] opacity-0 group-hover:opacity-20 blur-xl transition duration-500 -z-10"></div>
              <img
                src="/Profile-img.jpeg"
                alt="Abdul Raheem"
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
