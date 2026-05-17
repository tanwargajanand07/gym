import { motion } from 'framer-motion';
import { Dumbbell, Activity, HeartPulse, Sparkles, TrendingDown, TrendingUp, Calendar } from 'lucide-react';
import { FaFire, FaRunning } from 'react-icons/fa';
import { GiWeightLiftingUp, GiBiceps } from 'react-icons/gi';

const programs = [
  {
    category: 'Strength & Power',
    icon: <Dumbbell size={22} />,
    gradient: 'from-amber-500 to-yellow-600',
    glowColor: 'cyan',
    items: [
      { name: 'Weightlifting', icon: <GiWeightLiftingUp size={28} />, color: '#06B6D4' },
      { name: 'Powerlifting', icon: <Dumbbell size={28} />, color: '#3B82F6' },
      { name: 'Bodybuilding', icon: <GiBiceps size={28} />, color: '#8B5CF6' },
    ]
  },
  {
    category: 'Cardio & Endurance',
    icon: <HeartPulse size={22} />,
    gradient: 'from-emerald-500 to-teal-500',
    glowColor: 'emerald',
    items: [
      { name: 'HIIT Training', icon: <FaFire size={28} />, color: '#F97316' },
      { name: 'Treadmill Sprints', icon: <FaRunning size={28} />, color: '#10B981' },
      { name: 'Cycling', icon: <Activity size={28} />, color: '#14B8A6' },
    ]
  },
  {
    category: 'Weight Loss',
    icon: <TrendingDown size={22} />,
    gradient: 'from-rose-500 to-pink-500',
    glowColor: 'rose',
    items: [
      { name: 'Fat Burn Cardio', icon: <FaFire size={28} />, color: '#F43F5E' },
      { name: 'Circuit Training', icon: <Activity size={28} />, color: '#EC4899' },
      { name: 'Diet Planning', icon: <Sparkles size={28} />, color: '#DB2777' },
    ]
  },
  {
    category: 'Weight Gain',
    icon: <TrendingUp size={22} />,
    gradient: 'from-amber-500 to-orange-500',
    glowColor: 'amber',
    items: [
      { name: 'Bulking Program', icon: <GiBiceps size={28} />, color: '#F59E0B' },
      { name: 'Mass Building', icon: <GiWeightLiftingUp size={28} />, color: '#F97316' },
      { name: 'Nutrition Plan', icon: <Sparkles size={28} />, color: '#EF4444' },
    ]
  },
  {
    category: 'Workout Diet Plan',
    icon: <Calendar size={22} />,
    gradient: 'from-violet-500 to-purple-500',
    glowColor: 'violet',
    items: [
      { name: 'Pre-Workout Meal', icon: <Sparkles size={28} />, color: '#8B5CF6' },
      { name: 'Post-Workout Recovery', icon: <Activity size={28} />, color: '#A855F7' },
      { name: 'Protein & Macros', icon: <GiBiceps size={28} />, color: '#D946EF' },
    ]
  },
];

export default function Programs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const skillItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, delay: i * 0.08 }
    })
  };

  return (
    <section id="programs" className="pt-12 pb-4 relative">
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Our <span className="text-amber-400">Programs</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            Choose from a variety of tailored programs designed to help you reach your goals.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {programs.map((programGroup, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${programGroup.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-lg transition-all duration-500`}></div>
              
              <div className="relative bg-white/80 dark:bg-slate-800/50 backdrop-blur-lg border border-slate-200 dark:border-slate-700/50 rounded-2xl shadow-lg p-6 h-full transition-all duration-500 group-hover:border-transparent group-hover:shadow-xl overflow-hidden">
                
                {/* Subtle background pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                  <div className={`w-full h-full bg-gradient-to-br ${programGroup.gradient} rounded-full blur-2xl`}></div>
                </div>

                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${programGroup.gradient} text-white shadow-lg`}>
                    {programGroup.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {programGroup.category}
                  </h3>
                </div>

                {/* Divider */}
                <div className={`w-full h-px bg-gradient-to-r ${programGroup.gradient} opacity-20 mb-6`}></div>

                {/* Program items */}
                <div className="space-y-3">
                  {programGroup.items.map((program, i) => (
                    <motion.div
                      key={i}
                      custom={i}
                      variants={skillItemVariants}
                      whileHover={{ x: 4, scale: 1.02 }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-900/30 border border-slate-100 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300 group/item"
                    >
                      <div 
                        className="flex-shrink-0 transition-transform duration-300 group-hover/item:scale-110 group-hover/item:rotate-6"
                        style={{ color: program.color }}
                      >
                        {program.icon}
                      </div>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover/item:text-slate-900 dark:group-hover/item:text-white transition-colors">
                        {program.name}
                      </span>
                    </motion.div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
