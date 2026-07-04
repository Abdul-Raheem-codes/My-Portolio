import { Icons } from "../components/Icons";

export const ContactSection = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="pt-16 sm:pt-24 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 border-t border-white/10 relative overflow-hidden"
    >
      {/* Animated background glow */}
      <div className="absolute top-1/2 left-1/4 w-[400px] sm:w-[800px] h-[200px] sm:h-[400px] bg-blue-600/10 blur-[100px] sm:blur-[150px] -z-10 animate-pulse"></div>
      <div
        className="absolute top-1/2 right-1/4 w-[400px] sm:w-[800px] h-[200px] sm:h-[400px] bg-purple-600/10 blur-[100px] sm:blur-[150px] -z-10 animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start mb-16 md:mb-24">
          {/* Contact Info */}
          <div data-aos="fade-right">
            <h2 className="text-[10px] sm:text-[11px] font-bold text-blue-500 tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6">
              Contact
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-6 sm:mb-8 leading-tight">
              Expertise for your <br /> next big project.
            </h3>
            <p className="text-slate-400 text-sm sm:text-base md:text-lg mb-6 sm:mb-10 leading-relaxed max-w-md">
              I am currently open to freelance opportunities and full-time
              frontend roles. Whether you have a question or just want to say
              hi, my inbox is always open.
            </p>

            <div className="space-y-4 sm:space-y-6">
              <ContactLink
                href="mailto:abdulraheem.codes@gmail.com"
                icon={<Icons.Mail />}
                label="Email me"
                value="abdulraheem.codes@gmail.com"
                hoverColor="hover:bg-blue-600/30 group-hover:text-blue-400"
              />

              <ContactLink
                href="tel:+923364422381"
                icon={<Icons.Phone />}
                label="Call me"
                value="+92 336 4422381"
                hoverColor="hover:bg-purple-600/30 group-hover:text-purple-400"
              />
            </div>
          </div>

          {/* Project Inquiry Box */}
          <div className="relative" data-aos="fade-left">
            <div className="bg-slate-900/50 border border-white/10 p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[40px] backdrop-blur-md relative z-10 hover:border-blue-500/30 transition duration-300 hover:bg-slate-900/70 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/10">
              <h4 className="text-lg sm:text-2xl font-bold text-white mb-4 sm:mb-6">
                Project Inquiry
              </h4>
              <div className="space-y-3 sm:space-y-4">
                <InquiryBox label="Location" value="Bahawalpur, Punjab, PK" color="text-blue-400" />
                <InquiryBox label="Availability" value="Available for 20+ hours / week" color="text-purple-400" />
              </div>
              <a
                href="mailto:abdulraheem.codes@gmail.com"
                className="w-full mt-6 sm:mt-8 flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 sm:py-4 rounded-lg sm:rounded-2xl hover:opacity-90 hover:shadow-xl transition-all duration-300 shadow-lg shadow-blue-600/20 uppercase tracking-widest text-[10px] sm:text-xs transform hover:scale-105"
              >
                Send a Message <Icons.ExternalLink />
              </a>
            </div>
            {/* Decorative design element */}
            <div className="absolute -bottom-6 -right-6 w-24 sm:w-32 h-24 sm:h-32 border-r-2 border-b-2 border-white/10 rounded-br-2xl sm:rounded-br-[40px]"></div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 sm:pt-12 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-4 text-slate-600 text-[9px] sm:text-[10px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-center sm:text-left">
          <p>© {currentYear} ABDUL RAHEEM — DESIGNED FOR PERFORMANCE</p>
          <div className="flex gap-6 sm:gap-10">
            <a
              href="https://github.com/Abdul-Raheem-codes"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition duration-300 pb-1 border-b-2 border-transparent hover:border-blue-400 transform hover:scale-110"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-raheem-frontend/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition duration-300 pb-1 border-b-2 border-transparent hover:border-purple-400 transform hover:scale-110"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/**
 * Reusable Contact Link Component
 */
const ContactLink = ({ href, icon, label, value, hoverColor }) => (
  <a href={href} className="flex items-center gap-3 sm:gap-4 group hover:scale-105 transition duration-300">
    <div
      className={`w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/5 flex items-center justify-center transition duration-300 transform group-hover:scale-110 flex-shrink-0 ${hoverColor}`}
    >
      {icon}
    </div>
    <div className="group-hover:translate-x-2 transition duration-300">
      <p className="text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-widest font-bold">
        {label}
      </p>
      <p className="text-white font-medium text-sm sm:text-base">{value}</p>
    </div>
  </a>
);

/**
 * Reusable Inquiry Box Component
 */
const InquiryBox = ({ label, value, color }) => (
  <div className="p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-2xl border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition duration-300 transform hover:scale-105">
    <p className={`${color} font-bold text-xs uppercase mb-1`}>{label}</p>
    <p className="text-slate-300 text-sm">{value}</p>
  </div>
);

export default ContactSection;
