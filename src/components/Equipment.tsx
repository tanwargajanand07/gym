import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const equipmentList = [
  {
    name: 'Smith Machine',
    category: 'Strength & Stabilization',
    description: 'The Smith Machine is perfect for safe, heavy lifting. It features a fixed barbell path that provides stabilization, making it ideal for both beginners learning form and advanced lifters pushing their limits.',
    exercises: ['Squats', 'Bench Press', 'Lunges', 'Shoulder Press'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop'
  },
  {
    name: 'Cable Crossover',
    category: 'Functional Training',
    description: 'A highly versatile machine that provides constant tension throughout the entire range of motion. It allows for a wide variety of exercises targeting almost every muscle group from multiple angles.',
    exercises: ['Chest Flyes', 'Tricep Pushdowns', 'Face Pulls', 'Cable Curls'],
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop'
  },
  {
    name: 'Leg Press Machine',
    category: 'Lower Body Hypertrophy',
    description: 'Designed to build massive leg strength without putting unnecessary strain on the lower back. The adjustable seat and heavy weight capacity make it essential for comprehensive lower body development.',
    exercises: ['Leg Press', 'Calf Raises', 'Single-Leg Press'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop'
  },
  {
    name: 'Premium Free Weights',
    category: 'Core & Stabilizer Muscles',
    description: 'Our extensive collection of dumbbells and kettlebells (up to 50kg+) is perfect for isolating specific muscles, improving imbalances, and engaging core stabilizers during lifts.',
    exercises: ['Dumbbell Press', 'Bicep Curls', 'Goblet Squats', 'Lateral Raises'],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop'
  }
];

export default function Equipment() {
  return (
    <section id="equipment" className="pt-6 pb-20 relative">
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Premium <span className="text-amber-400">Gym Equipment</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-20">
          {equipmentList.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row gap-10 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              
              <div className="w-full md:w-1/2 group relative">
                <Tilt 
                  tiltMaxAngleX={5} 
                  tiltMaxAngleY={5} 
                  scale={1.02}
                  transitionSpeed={2500}
                  className="w-full"
                >
                  <div className="absolute inset-0 bg-amber-500/10 dark:bg-amber-500/20 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className="relative rounded-2xl overflow-hidden bg-white/80 dark:bg-slate-800/50 backdrop-blur-lg border border-slate-200 dark:border-white/10 aspect-[4/3] md:aspect-video shadow-lg">
                  <div className="absolute inset-0 bg-slate-900/10 dark:bg-slate-900/20 transition-colors duration-500 z-10 pointer-events-none"></div>
                  
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 object-center"
                  />
                </div>
                </Tilt>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <div className="mb-2 text-amber-400 text-sm font-semibold tracking-wider uppercase">
                  {item.category}
                </div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  {item.name}
                </h3>
                
                <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-white/5 shadow-sm p-6 rounded-xl mb-6 relative z-20">
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <h4 className="text-slate-900 dark:text-white font-semibold mb-2">Key Exercises:</h4>
                  <div className="flex flex-wrap gap-2">
                    {item.exercises.map((exercise, i) => (
                      <span key={i} className="px-3 py-1 bg-amber-50 dark:bg-amber-500/10 text-cyan-700 dark:text-amber-400 text-sm rounded-full border border-amber-100 dark:border-amber-500/20">
                        {exercise}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
