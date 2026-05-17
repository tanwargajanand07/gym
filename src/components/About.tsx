import { motion } from 'framer-motion';
import { Dumbbell, Users, Activity } from 'lucide-react';
export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-12 relative">
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About <span className="text-amber-400">Us</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-lg border border-slate-200 dark:border-slate-700/50 rounded-2xl shadow-xl p-8 relative z-10 transition-all hover:shadow-amber-500/10">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Welcome to Muscle Craft Gym 💪
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                Muscle Craft Gym is more than just a fitness center; it's a community dedicated to helping you achieve your physical and mental best. With state-of-the-art facilities and a welcoming atmosphere, we are your partners in transformation.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                Established with the goal of providing an unparalleled fitness experience, we offer top-tier equipment, personalized training programs, and a variety of group classes designed for all fitness levels.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Whether you are a beginner taking your first step or a seasoned athlete pushing your limits, our expert trainers are here to guide, motivate, and inspire you every step of the way.
              </p>
            </div>
            {/* Decorative background block */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-amber-500/20 rounded-2xl z-0 group-hover:border-amber-500/40 transition-colors duration-500"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-white/5 shadow-sm p-6 rounded-2xl flex items-start gap-4 hover:border-amber-400 dark:hover:border-amber-500/30 transition-colors group">
              <div className="p-3 bg-amber-100 dark:bg-amber-500/10 rounded-xl text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                <Dumbbell size={24} />
              </div>
              <div>
                <h4 className="text-slate-900 dark:text-white text-lg font-medium mb-2">Premium Equipment</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Access to the latest, high-quality machines and free weights to ensure an effective and safe workout.</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-white/5 shadow-sm p-6 rounded-2xl flex items-start gap-4 hover:border-yellow-500 dark:hover:border-yellow-600/30 transition-colors group">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-600/10 rounded-xl text-yellow-700 dark:text-yellow-500 group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>
              <div>
                <h4 className="text-slate-900 dark:text-white text-lg font-medium mb-2">Expert Trainers</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Our certified personal trainers create customized plans tailored specifically to your body and goals.</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-white/5 shadow-sm p-6 rounded-2xl flex items-start gap-4 hover:border-purple-400 dark:hover:border-purple-500/30 transition-colors group">
              <div className="p-3 bg-purple-100 dark:bg-purple-500/10 rounded-xl text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                <Activity size={24} />
              </div>
              <div>
                <h4 className="text-slate-900 dark:text-white text-lg font-medium mb-2">Group Classes</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Join our high-energy group sessions ranging from Yoga and Pilates to intense HIIT and CrossFit.</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
