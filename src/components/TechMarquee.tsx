import MarqueePkg from 'react-fast-marquee';
import { useTheme } from '../context/ThemeContext';
import { Dumbbell, HeartPulse, Activity, Flame, Clock, Coffee, ShieldCheck, Timer } from 'lucide-react';

export default function TechMarquee() {
  const { theme } = useTheme();
  
  // Handle Vite's CJS to ESM import resolution for this specific package
  const Marquee = MarqueePkg.default || MarqueePkg;
  
  const techStack = [
    { name: "Weightlifting", icon: <Dumbbell size={40} strokeWidth={1.5} />, color: "text-slate-800 dark:text-white" },
    { name: "Cardio Training", icon: <HeartPulse size={40} strokeWidth={1.5} />, color: "text-[#E11D48]" },
    { name: "High Intensity", icon: <Activity size={40} strokeWidth={1.5} />, color: "text-[#06B6D4]" },
    { name: "CrossFit", icon: <Flame size={40} strokeWidth={1.5} />, color: "text-[#F97316]" },
    { name: "24/7 Access", icon: <Clock size={40} strokeWidth={1.5} />, color: "text-[#10B981]" },
    { name: "Cafe & Supps", icon: <Coffee size={40} strokeWidth={1.5} />, color: "text-[#8B5CF6]" },
    { name: "Safe Environment", icon: <ShieldCheck size={40} strokeWidth={1.5} />, color: "text-[#3B82F6]" },
    { name: "Personal Training", icon: <Timer size={40} strokeWidth={1.5} />, color: "text-[#F59E0B]" }
  ];

  return (
    <div className="w-full max-w-[1920px] mx-auto py-8 border-y border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-slate-900/20 backdrop-blur-sm overflow-hidden z-20 relative">
      <Marquee 
        gradient={true} 
        gradientColor={theme === 'dark' ? [2, 6, 23] : [248, 250, 252]} 
        speed={40}
        autoFill={true}
      >
        {techStack.map((tech, index) => (
          <div 
            key={index} 
            className="mx-6 md:mx-8 flex flex-col items-center justify-center gap-3 hover:-translate-y-2 transition-transform duration-300 w-24 group"
          >
            <div className={`${tech.color} drop-shadow-sm group-hover:drop-shadow-md transition-all`}>
              {tech.icon}
            </div>
            <span className="text-xs md:text-sm font-semibold text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-white transition-colors whitespace-nowrap">
              {tech.name}
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
