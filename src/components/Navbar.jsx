import { useState } from "react";

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 hover:border-white/20 transition duration-300 hover:bg-slate-900/80">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white text-sm sm:text-base shadow-lg shadow-purple-500/20 transform hover:scale-110 transition duration-300 cursor-pointer">
            AR
          </div>
          <span className="hidden sm:block font-bold tracking-tight text-white uppercase text-xs sm:text-sm">
            Abdul Raheem
          </span>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5"
          aria-label="Toggle menu"
        >
          <div
            className={`w-6 h-0.5 bg-slate-300 transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-slate-300 transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-slate-300 transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></div>
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-4 lg:gap-8 text-[11px] font-bold uppercase tracking-[0.2em]">
          <a
            href="#about"
            className="hover:text-blue-400 transition duration-300 pb-2 border-b-2 border-transparent hover:border-blue-400"
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:text-blue-400 transition duration-300 pb-2 border-b-2 border-transparent hover:border-blue-400"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="hover:text-blue-400 transition duration-300 pb-2 border-b-2 border-transparent hover:border-blue-400"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-purple-400 transition duration-300 pb-2 border-b-2 border-purple-500 underline decoration-purple-500 underline-offset-4 hover:border-purple-400"
          >
            Hire Me
          </a>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-4 right-4 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex flex-col gap-4">
          <a
            href="#about"
            className="text-sm font-bold uppercase tracking-[0.2em] hover:text-blue-400 transition pb-2 border-b border-white/10"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </a>
          <a
            href="#skills"
            className="text-sm font-bold uppercase tracking-[0.2em] hover:text-blue-400 transition pb-2 border-b border-white/10"
            onClick={() => setMobileMenuOpen(false)}
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-sm font-bold uppercase tracking-[0.2em] hover:text-blue-400 transition pb-2 border-b border-white/10"
            onClick={() => setMobileMenuOpen(false)}
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-sm font-bold uppercase tracking-[0.2em] text-purple-400 transition pb-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
