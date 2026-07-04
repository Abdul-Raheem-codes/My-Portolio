import { Icons } from "../components/Icons";
import { SKILLS } from "../constants/skills";

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 max-w-7xl mx-auto w-full">
      <div className="mb-12 sm:mb-16 md:mb-20" data-aos="fade-up">
        <p className="text-center text-blue-400 font-mono tracking-[0.3em] sm:tracking-[0.4em] text-[10px] sm:text-xs font-bold mb-3 sm:mb-4">
          💻 EXPERTISE
        </p>
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
          Technical Stack
        </h2>
        <p className="text-center text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Mastering modern web technologies and best practices
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {SKILLS.map((skill, i) => (
          <SkillCard key={i} skill={skill} />
        ))}
      </div>
    </section>
  );
};

/**
 * Individual Skill Card Component
 * Reusable component for displaying a single skill
 */
const SkillCard = ({ skill }) => {
  // Map skill names to icons - can be expanded
  const getIconForSkill = (name) => {
    switch (name) {
      case "React.js":
      case "JavaScript ES6+":
      case "UI/UX Logic":
        return <Icons.Code />;
      case "Tailwind CSS":
      case "Responsive Design":
        return <Icons.Layout />;
      case "REST APIs":
        return <Icons.Database />;
      case "State Management":
        return <Icons.Cpu />;
      case "Git / GitHub":
        return <Icons.GitBranch />;
      default:
        return <Icons.Code />;
    }
  };

  return (
    <div className={`flex flex-col items-center p-4 sm:p-6 md:p-8 bg-slate-900/30 backdrop-blur-xl border border-white/15 rounded-xl sm:rounded-2xl md:rounded-3xl hover:border-white/40 transition-all duration-300 group transform hover:scale-110 hover:bg-slate-800/50 hover:shadow-2xl`}>
      <div
        className={`mb-3 sm:mb-4 md:mb-6 text-slate-400 group-hover:text-white transition-all duration-300 transform group-hover:scale-130 group-hover:rotate-12 p-2 sm:p-3 md:p-4 rounded-full bg-gradient-to-br ${skill.color} bg-opacity-20 group-hover:bg-opacity-40`}
      >
        {getIconForSkill(skill.name)}
      </div>
      <span className="text-white font-bold text-[10px] sm:text-[11px] md:text-[12px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-center group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition line-clamp-2">
        {skill.name}
      </span>
    </div>
  );
};

export default SkillsSection;
