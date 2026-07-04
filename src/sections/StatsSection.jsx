import { STATS } from "../constants";

export const StatsSection = () => {
  return (
    <div className="border-y border-white/10 bg-gradient-to-r from-blue-600/10 via-transparent to-purple-600/10 backdrop-blur-lg py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center font-bold">
        {STATS.map((stat, idx) => (
          <div key={idx} className="group">
            <h4 className={`text-3xl sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r ${stat.color} group-hover:scale-110 transition duration-300`}>
              {stat.value}
            </h4>
            <p className="text-slate-400 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] mt-2 sm:mt-3 group-hover:text-slate-300 transition">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;
