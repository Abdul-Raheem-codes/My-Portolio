import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  useEffect(() => {
    // Initializing AOS animations
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Inline SVG Icon Components
  const Icons = {
    Github: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
    Mail: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    Phone: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    ExternalLink: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" x2="21" y1="14" y2="3" />
      </svg>
    ),
    Code: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    CheckCircle: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
    Layout: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <line x1="3" x2="21" y1="9" y2="9" />
        <line x1="9" x2="9" y1="21" y2="9" />
      </svg>
    ),
    Database: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
    Cpu: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="15" x2="23" y2="15" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="15" x2="4" y2="15" />
      </svg>
    ),
    GitBranch: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
      </svg>
    ),
  };

  const downloadHTMLCV = () => {
    const cvData = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Abdul Raheem - CV</title>
      <style>
        body { font-family: 'Times New Roman', serif; line-height: 1.5; color: #000; max-width: 800px; margin: 40px auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 20px; }
        h1 { margin: 0; text-transform: uppercase; font-size: 24px; }
        .contact { margin: 5px 0; font-size: 14px; }
        h2 { border-bottom: 1px solid #000; text-transform: uppercase; font-size: 18px; margin-top: 20px; }
        .job-title { font-weight: bold; display: flex; justify-content: space-between; }
        .project-item { margin-bottom: 10px; }
        .project-name { font-weight: bold; }
        ul { margin-top: 5px; padding-left: 20px; }
        li { margin-bottom: 3px; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Abdul Raheem</h1>
        <p class="contact">abdulraheem.codes@gmail.com | +923364422381 | Bahawalpur, Punjab</p>
        <p class="contact">Frontend Web Developer</p>
      </div>
      
      <h2>Summary</h2>
      <p style="font-size: 14px;">Passionate Frontend Developer with expertise in React and API integration. Committed to creating seamless user experiences and collaborating effectively to deliver exceptional digital solutions and drive company success.</p>
 <h2>Education</h2>
      <div class="job-title">
        <span>BS Software Engineering</span>
        <span>2023 – 2027</span>
      </div>
      <div style="font-style: italic; font-size: 14px;">Bahawalpur, Punjab</div>
      <ul>
        <li>Strong foundation in Data Structures (DSA) and Software Engineering principles.</li>
        <li>Specialized in component-based UIs and modern web performance optimization.</li>
      </ul>
      

      <h2>Experience</h2>
      <div class="job-title">
        <span>Frontend Developer (React & API Integration)</span>
        <span>Sep 2025 – Present</span>
      </div>
      <div style="font-style: italic; font-size: 14px;">Self Projects | Bahawalpur</div>
      <ul>
        <li>Built fast, responsive SPAs using React.js and Hooks (useState, useEffect) for smooth user experiences.</li>
        <li>Connected RESTful APIs using Axios/Fetch to handle live data with stable error handling.</li>
        <li>Developed mobile-first designs ensuring 100% compatibility across all screen sizes.</li>
        <li>Optimized workflow using React Router for navigation and Git for version control.</li>
      </ul>

      <h2>Projects</h2>
      <div class="project-item">
        <span class="project-name">E-commerce Website:</span> <span style="font-size: 14px;">Built a fully responsive e-commerce UI with modern design practices and React.</span>
      </div>
      <div class="project-item">
        <span class="project-name">User Management System:</span> <span style="font-size: 14px;">Implemented full CRUD functionality and API testing using Postman.</span>
      </div>
      <div class="project-item">
        <span class="project-name">Amazon Clone:</span> <span style="font-size: 14px;">Developed a responsive layout using Tailwind CSS.</span>
      </div>
      <div class="project-item">
        <span class="project-name">IUB Clone:</span> <span style="font-size: 14px;">Created a university website clone using pure CSS structures.</span>
      </div>
      <div class="project-item">
        <span class="project-name">Digital Clock & Stopwatch:</span> <span style="font-size: 14px;">Real-time utility apps using JavaScript timing functions.</span>
      </div>
      <div class="project-item">
        <span class="project-name">Redux & Routing Apps:</span> <span style="font-size: 14px;">Integrated global state management and multi-page navigation.</span>
      </div>

     <h2>Skills</h2>
      <ul style="list-style-type: none; padding-left: 0; font-size: 14px;">
        <li><strong>Languages/Frameworks:</strong> JavaScript (ES6+), React.js, HTML5, CSS3, Tailwind CSS</li>
        <li><strong>Technical:</strong> API Integration (Axios/Fetch), State Management, RESTful APIs, CRUD Operations</li>
        <li><strong>Tools:</strong> Git, GitHub, Postman, Chrome DevTools, Responsive Design</li>
      </ul>
    </body>
    </html>
  `;

    const blob = new Blob([cvData], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Abdul_Raheem_CV.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-purple-500/30 font-sans">
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-3 hover:border-white/20 transition duration-300 hover:bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/20 transform hover:scale-110 transition duration-300 cursor-pointer">
              AR
            </div>
            <span className="hidden sm:block font-bold tracking-tight text-white uppercase text-sm">
              Abdul Raheem
            </span>
          </div>
          <div className="flex gap-4 md:gap-8 text-[11px] font-bold uppercase tracking-[0.2em]">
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
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-48 pb-40 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[150px] -z-10 animate-pulse"></div>
        <div
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[150px] -z-10 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-30">
          <div
            className="flex-1 text-center md:text-left gap-6"
            data-aos="fade-up"
          >
            <div className="inline-block px-4 py-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 rounded-full mb-6">
              <p className="text-blue-300 font-mono tracking-[0.3em] text-xs font-bold">
                ✨ Available for Freelance Projects
              </p>
            </div>
            <h1 className="text-7xl md:text-7xl font-black text-white leading-[0.95] mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-purple-300 to-blue-400">
              FRONTEND <br />
              DEVELOPER
            </h1>
            <p className="text-lg text-slate-300 mb-12 max-w-xl leading-relaxed font-light">
              Crafting high-performance React applications with pixel-perfect
              UIs, seamless API integration, and exceptional user experiences.
              Based in Bahawalpur.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-6">
              <a
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:scale-110 shadow-lg shadow-blue-600/40 backdrop-blur-sm tracking-wider text-sm border border-blue-400/20"
              >
                VIEW PROJECTS
              </a>
              <button
                onClick={downloadHTMLCV}
                className="px-8 py-4 border-2 border-purple-400/50 bg-purple-600/10 backdrop-blur-md rounded-xl hover:bg-purple-600/20 hover:border-purple-300 transition-all duration-300 transform hover:scale-105 tracking-wider text-sm hover:text-purple-200 text-purple-300 font-bold cursor-pointer"
              >
                DOWNLOAD CV
              </button>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Abdul-Raheem-codes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-blue-400/30 rounded-full hover:bg-blue-600/40 hover:border-blue-300 transition-all duration-300 hover:text-blue-300 transform hover:scale-120 backdrop-blur-sm bg-blue-600/10"
                >
                  <Icons.Github />
                </a>
                <a
                  href="mailto:abdulraheem.codes@gmail.com"
                  className="p-4 border border-purple-400/30 rounded-full hover:bg-purple-600/40 hover:border-purple-300 transition-all duration-300 hover:text-purple-300 transform hover:scale-120 backdrop-blur-sm bg-purple-600/10"
                >
                  <Icons.Mail />
                </a>
              </div>
            </div>
          </div>

          {/* Picture Section */}
          <div className="hidden md:flex flex-1" data-aos="zoom-in-left">
            <div className="relative w-80 h-[480px] bg-slate-900/40 backdrop-blur-xl border border-white/15 rounded-[40px] flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition duration-700 group transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/30">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[40px] opacity-0 group-hover:opacity-20 blur-xl transition duration-500 -z-10"></div>
              <img
                src="/Profile-img.jpeg"
                alt="Abdul Raheem"
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS BAR --- */}
      <div className="border-y border-white/10 bg-gradient-to-r from-blue-600/10 via-transparent to-purple-600/10 backdrop-blur-lg py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center font-bold">
          <div className="group">
            <h4 className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300 group-hover:scale-110 transition duration-300">
              2+
            </h4>
            <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] mt-3 group-hover:text-slate-300 transition">
              Happy Client
            </p>
          </div>
          <div className="group">
            <h4 className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-300 group-hover:scale-110 transition duration-300">
              10+
            </h4>
            <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] mt-3 group-hover:text-slate-300 transition">
              Projects Completed
            </p>
          </div>
          <div className="group">
            <h4 className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 group-hover:scale-110 transition duration-300">
              100%
            </h4>
            <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] mt-3 group-hover:text-slate-300 transition">
              Responsive UI
            </p>
          </div>
          <div className="group">
            <h4 className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 group-hover:scale-110 transition duration-300">
              24/7
            </h4>
            <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] mt-3 group-hover:text-slate-300 transition">
              Support Available
            </p>
          </div>
        </div>
      </div>

      {/* --- DETAILED EXPERIENCE (From CV) --- */}
      <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          <div data-aos="fade-right">
            <div className="inline-block px-4 py-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 rounded-full mb-6">
              <p className="text-blue-300 text-[11px] font-bold tracking-[0.4em] uppercase">
                Experience
              </p>
            </div>
            <h3 className="text-5xl font-bold text-white mb-12 leading-tight">
              Professional <br /> Journey
            </h3>

            <div className="space-y-12">
              <div className="relative pl-8 border-l-2 border-blue-500/50">
                <div className="absolute -left-[9px] top-0 w-5 h-5 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.6)]"></div>
                <h4 className="text-xl font-bold text-white uppercase tracking-tight group-hover:text-blue-400 transition">
                  Frontend Developer (React & API)
                </h4>
                <p className="text-slate-400 mb-6 text-sm font-medium">
                  Self Projects | Sep 2025 – Present
                </p>
                <ul className="space-y-4 text-slate-400 text-sm leading-relaxed">
                  <li className="flex gap-3 hover:text-slate-200 transition">
                    <span className="text-blue-400 mt-0.5">
                      <Icons.CheckCircle />
                    </span>{" "}
                    Built fast, responsive SPAs using React Hooks (useState,
                    useEffect).
                  </li>
                  <li className="flex gap-3 hover:text-slate-200 transition">
                    <span className="text-blue-400 mt-0.5">
                      <Icons.CheckCircle />
                    </span>{" "}
                    Connected RESTful APIs using Axios/Fetch with stable error
                    handling.
                  </li>
                  <li className="flex gap-3 hover:text-slate-200 transition">
                    <span className="text-blue-400 mt-0.5">
                      <Icons.CheckCircle />
                    </span>{" "}
                    Developed mobile-first designs ensuring 100% device
                    compatibility.
                  </li>
                  <li className="flex gap-3 hover:text-slate-200 transition">
                    <span className="text-blue-400 mt-0.5">
                      <Icons.CheckCircle />
                    </span>{" "}
                    Optimized workflow via React Router and Git version control.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div data-aos="fade-left">
            <div className="inline-block px-4 py-2 bg-purple-600/20 backdrop-blur-md border border-purple-400/30 rounded-full mb-6">
              <p className="text-purple-300 text-[11px] font-bold tracking-[0.4em] uppercase">
                Education
              </p>
            </div>
            <h3 className="text-5xl font-bold text-white mb-12 leading-tight">
              Academic <br /> Foundation
            </h3>
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/15 p-12 rounded-[30px] hover:bg-slate-900/60 hover:border-blue-500/30 transition duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/20 group">
              <h4 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition">
                Software Engineering
              </h4>
              <p className="text-blue-400 font-medium mb-10 group-hover:text-blue-300 transition">
                Bahawalpur | 2023 – 2027
              </p>
              <div className="space-y-6 text-sm text-slate-400">
                <div className="p-6 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 backdrop-blur-lg rounded-2xl border border-blue-400/20 hover:border-blue-400/50 hover:bg-blue-600/20 transition duration-300 group/item">
                  <span className="text-blue-300 font-bold block mb-2 text-xs uppercase tracking-widest group-hover/item:text-blue-200 transition">
                    Core Fundamentals
                  </span>
                  <p className="text-slate-300 group-hover/item:text-slate-200 transition">
                    Strong focus on Data Structures (DSA) and Software
                    Engineering principles.
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-r from-purple-600/10 to-pink-600/10 backdrop-blur-lg rounded-2xl border border-purple-400/20 hover:border-purple-400/50 hover:bg-purple-600/20 transition duration-300 group/item">
                  <span className="text-purple-300 font-bold block mb-2 text-xs uppercase tracking-widest group-hover/item:text-purple-200 transition">
                    Modern Stack
                  </span>
                  <p className="text-slate-300 group-hover/item:text-slate-200 transition">
                    Specialized in component-based UIs using React.js and
                    JavaScript ES6+.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- ALL CV PROJECTS --- */}
      <section id="projects" className="py-32 px-6 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <h2 className="text-[11px] font-bold text-blue-500 tracking-[0.4em] uppercase mb-6">
                Portfolio
              </h2>
              <h3 className="text-5xl font-bold text-white">
                Featured Projects
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "MTS LLC — Medical Billing & RCM Website",
                tag: "Next.js / SEO / AI-Assisted / Real Client",
                desc: "Built a complete production website for a US-based Medical Billing & Revenue Cycle Management company. Developed using AI-assisted development and prompt engineering techniques. Features include service pages, specialty listings, blog section, contact forms, and full SEO optimization.",
                image:
                  "https://api.microlink.io/?url=https://medtrackservices.com&screenshot=true&meta=false&embed=screenshot.url",
                github: "#",
                live: "https://medtrackservices.com/",
                color: "from-blue-600 to-indigo-600",
              },
              {
                title: "Fund Record Management System",
                tag: "React / Firebase / Tailwind CSS / Real Client",
                desc: "Built a full-stack fund management web app for a private savings group. Features dual portals (Admin & Member), monthly record tracking, loan & installment management with auto-calculations, PDF reports, real-time Firebase Firestore database, and mobile-responsive design.",
                image:
                  "https://api.microlink.io/?url=https://apna-paisa-apni-marzi.netlify.app/&screenshot=true&meta=false&embed=screenshot.url",
                github:
                  "https://github.com/Abdul-Raheem-codes/fund-record-management-system",
                live: "https://apna-paisa-apni-marzi.netlify.app",
                color: "from-emerald-600 to-teal-600",
              },
              {
                title: "E-commerce Website",
                tag: "JavaScript",
                desc: "Developed a fully responsive luxury e-commerce web application using JavaScript with dynamic product filtering, shopping cart management, wishlist functionality, multi-step checkout, and user authentication system.",
                image:
                  "https://api.microlink.io/?url=https://maison-lumiere-store.netlify.app&screenshot=true&meta=false&embed=screenshot.url",
                github: "#",
                live: "https://maison-lumiere-store.netlify.app/",
                color: "from-blue-500 to-cyan-500",
              },
              {
                title: "Amazon Clone",
                tag: "Tailwind CSS",
                desc: "Built a responsive Amazon clone UI using Tailwind CSS, replicating multiple pages including Home, Product Detail, Sign In, Sign Up, and Amazon Prime page with pixel-perfect layout components like navbar, hero section, product grid, and footer.",
                image:
                  "https://api.microlink.io/?url=https://amazon-clone-frontend-tailwind.netlify.app&screenshot=true&meta=false&embed=screenshot.url",
                github: "#",
                live: "https://amazon-clone-frontend-tailwind.netlify.app/",
                color: "from-orange-500 to-red-500",
              },
              
              {
                title: "Ecommerce App",
                tag: "React/ API",
                desc: "Built a full-featured ecommerce app in React with live product data from an API, search functionality, and user authentication including Sign In and Sign Up.",
                image:
                  "https://api.microlink.io/?url=https://escrow-market-react.netlify.app/&screenshot=true&meta=false&embed=screenshot.url",
                github:
                  "https://github.com/Abdul-Raheem-codes/React-JS-Projects/tree/main/ecommerce-project/ecommerce",
                live: "https://escrow-market-react.netlify.app/",
                color: "from-pink-500 to-rose-500",
              },
              {
                title: "To-Do App",
                tag: "React / JavaScript",
                desc: "Built a dynamic and responsive Todo app using React, featuring task creation, deletion, and completion tracking with a clean and intuitive UI.",
                image:
                  "https://api.microlink.io/?url=https://hadi-todo-app.netlify.app/&screenshot=true&meta=false&embed=screenshot.url",
                github: "#",
                live: "https://hadi-todo-app.netlify.app/",
                color: "from-green-500 to-emerald-500",
              },
              
              {
                title: "React Router App",
                tag: "React JS",
                desc: "Built a multi-page React app with React Router, featuring seamless page navigation, dynamic data fetching from a dummy API, and a search functionality across pages.",
                image:
                  "https://api.microlink.io/?url=https://react-routing-proj.netlify.app/&screenshot=true&meta=false&embed=screenshot.url",
                github:
                  "https://github.com/Abdul-Raheem-codes/React-JS-Projects/tree/main/react-router",
                live: "https://react-routing-proj.netlify.app/",
                color: "from-green-500 to-teal-500",
              },
              ,
              {
                title: "React news aggregator",
                tag: "React /Redux Toolkit/Axios",
                desc: "React news aggregator with Redux Toolkit state management, Axios interceptors, protected routes, and real-time search — built with CSS3",
                image: "https://api.microlink.io/?url=https://news-aggregater.netlify.app/login&screenshot=true&meta=false&embed=screenshot.url",
                github: "#",
                live: "https://news-aggregater.netlify.app/login",
                color: "from-fuchsia-500 to-pink-500",
              },
              {
                title: "Netflix Clone",
                tag: "HTML / CSS",
                desc: "Built a responsive Netflix landing page clone using CSS, eplicating the hero section, FAQ accordion layout, and footer.",
                image:
                  "https://api.microlink.io/?url=https://netstream-clone.netlify.app/&screenshot=true&meta=false&embed=screenshot.url",
                github: "#",
                live: "https://netstream-clone.netlify.app/",
                color: "from-indigo-500 to-purple-500",
              },
              {
                title: "Digital Clock",
                tag: "JavaScript",
                desc: "Real-time digital clock using JavaScript timing functions.",
                image:
                  "https://api.microlink.io/?url=https://digital-clock-mini-proj.netlify.app/&screenshot=true&meta=false&embed=screenshot.url",
                github: "#",
                live: "https://digital-clock-mini-proj.netlify.app/",
                color: "from-yellow-500 to-amber-500",
              },
              
            ].map((proj, idx) => (
              <div
                key={idx}
                className="group bg-slate-900/30 backdrop-blur-xl border border-white/15 rounded-[30px] p-10 hover:bg-slate-800/50 transition-all duration-500 relative overflow-hidden transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/30"
                data-aos="fade-up"
              >
                <div
                  className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${proj.color} rounded-full -mr-20 -mt-20 blur-3xl opacity-20 group-hover:opacity-40 transition duration-500`}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 rounded-[30px]"></div>
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-48 object-cover rounded-[20px] mb-8 transform group-hover:scale-110 transition duration-500 origin-center border border-white/10"
                />
                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition">
                  {proj.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-10 group-hover:text-slate-300 transition">
                  {proj.desc}
                </p>
                <div className="flex justify-between items-center border-t border-white/10 pt-6">
                  <span
                    className={`text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r ${proj.color} uppercase tracking-[0.2em]`}
                  >
                    {proj.tag}
                  </span>
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 group-hover:text-blue-400 cursor-pointer transition duration-300 transform group-hover:translate-x-1 group-hover:scale-125"
                  >
                    <Icons.ExternalLink />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SKILLS MATRIX --- */}
      <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-20" data-aos="fade-up">
          <p className="text-center text-blue-400 font-mono tracking-[0.4em] text-xs font-bold mb-4">
            💻 EXPERTISE
          </p>
          <h2 className="text-center text-5xl font-bold text-white mb-4">
            Technical Stack
          </h2>
          <p className="text-center text-slate-400 max-w-2xl mx-auto">
            Mastering modern web technologies and best practices
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              name: "React.js",
              icon: <Icons.Code />,
              color: "from-blue-500 to-cyan-500",
            },
            {
              name: "JavaScript ES6+",
              icon: <Icons.Code />,
              color: "from-yellow-500 to-orange-500",
            },
            {
              name: "Tailwind CSS",
              icon: <Icons.Layout />,
              color: "from-cyan-500 to-blue-500",
            },
            {
              name: "REST APIs",
              icon: <Icons.Database />,
              color: "from-green-500 to-emerald-500",
            },
            {
              name: "Responsive Design",
              icon: <Icons.Layout />,
              color: "from-purple-500 to-pink-500",
            },
            {
              name: "State Management",
              icon: <Icons.Cpu />,
              color: "from-indigo-500 to-purple-500",
            },
            {
              name: "Git / GitHub",
              icon: <Icons.GitBranch />,
              color: "from-orange-500 to-red-500",
            },
            {
              name: "UI/UX Logic",
              icon: <Icons.Code />,
              color: "from-pink-500 to-rose-500",
            },
          ].map((s, i) => (
            <div
              key={i}
              className={`flex flex-col items-center p-8 bg-slate-900/30 backdrop-blur-xl border border-white/15 rounded-3xl hover:border-white/40 transition-all duration-300 group transform hover:scale-110 hover:bg-slate-800/50 hover:shadow-2xl`}
            >
              <div
                className={`mb-6 text-slate-400 group-hover:text-white transition-all duration-300 transform group-hover:scale-130 group-hover:rotate-12 p-4 rounded-full bg-gradient-to-br ${s.color} bg-opacity-20 group-hover:bg-opacity-40`}
              >
                {s.icon}
              </div>
              <span className="text-white font-bold text-[11px] tracking-[0.2em] uppercase text-center group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition">
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER / CONTACT --- */}
      {/* --- PROFESSIONAL CONTACT SECTION --- */}
      <footer
        id="contact"
        className="pt-32 pb-12 px-6 border-t border-white/10 relative overflow-hidden"
      >
        {/* Animated background glow */}
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[400px] bg-blue-600/10 blur-[150px] -z-10 animate-pulse"></div>
        <div
          className="absolute top-1/2 right-1/4 w-[800px] h-[400px] bg-purple-600/10 blur-[150px] -z-10 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start mb-24">
            <div data-aos="fade-right">
              <h2 className="text-[11px] font-bold text-blue-500 tracking-[0.4em] uppercase mb-6">
                Contact
              </h2>
              <h3 className="text-5xl font-bold text-white mb-8 leading-tight">
                Expertise for your <br /> next big project.
              </h3>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-md">
                I am currently open to freelance opportunities and full-time
                frontend roles. Whether you have a question or just want to say
                hi, my inbox is always open.
              </p>

              <div className="space-y-6">
                <a
                  href="mailto:abdulraheem.codes@gmail.com"
                  className="flex items-center gap-4 group hover:scale-105 transition duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600/30 group-hover:text-blue-400 transition duration-300 transform group-hover:scale-110">
                    <Icons.Mail />
                  </div>
                  <div className="group-hover:translate-x-2 transition duration-300">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                      Email me
                    </p>
                    <p className="text-white font-medium">
                      abdulraheem.codes@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+923364422381"
                  className="flex items-center gap-4 group hover:scale-105 transition duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-600/30 group-hover:text-purple-400 transition duration-300 transform group-hover:scale-110">
                    <Icons.Phone />
                  </div>
                  <div className="group-hover:translate-x-2 transition duration-300">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                      Call me
                    </p>
                    <p className="text-white font-medium">+92 336 4422381</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative" data-aos="fade-left">
              <div className="bg-slate-900/50 border border-white/10 p-10 rounded-[40px] backdrop-blur-md relative z-10 hover:border-blue-500/30 transition duration-300 hover:bg-slate-900/70 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/10">
                <h4 className="text-2xl font-bold text-white mb-6">
                  Project Inquiry
                </h4>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition duration-300 transform hover:scale-105">
                    <p className="text-blue-400 font-bold text-xs uppercase mb-1">
                      Location
                    </p>
                    <p className="text-slate-300">Bahawalpur, Punjab, PK</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 hover:border-purple-500/30 transition duration-300 transform hover:scale-105">
                    <p className="text-purple-400 font-bold text-xs uppercase mb-1">
                      Availability
                    </p>
                    <p className="text-slate-300">
                      Available for 20+ hours / week
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:abdulraheem.codes@gmail.com"
                  className="w-full mt-8 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 rounded-2xl hover:opacity-90 hover:shadow-xl transition-all duration-300 shadow-lg shadow-blue-600/20 uppercase tracking-widest text-xs transform hover:scale-105"
                >
                  Send a Message <Icons.ExternalLink />
                </a>
              </div>
              {/* Decorative design element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-white/10 rounded-br-[40px]"></div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] font-bold tracking-[0.3em] uppercase">
            <p>© 2026 ABDUL RAHEEM — DESIGNED FOR PERFORMANCE</p>
            <div className="flex gap-10 mt-8 md:mt-0">
              <a
                href="https://github.com/Abdul-Raheem-codes"
                target="_blank"
                className="hover:text-blue-400 transition duration-300 pb-1 border-b-2 border-transparent hover:border-blue-400 transform hover:scale-110"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/abdul-raheem-frontend/"
                className="hover:text-purple-400 transition duration-300 pb-1 border-b-2 border-transparent hover:border-purple-400 transform hover:scale-110"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
