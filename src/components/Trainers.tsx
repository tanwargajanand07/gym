import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';

const trainers = [
  {
    name: 'Vishnu Joshi',
    title: 'Trainer & Powerlifter',
    description: 'Vishnu Joshi is a National Champion Powerlifter and an expert trainer. He provides specialized training in powerlifting, helping athletes build immense strength and perfect their lifting techniques.',
    specialties: ['Powerlifting', 'Strength Training', 'National Champion'],
    instagram: 'https://instagram.com/mr_lifter_1',
    twitter: '#',
    image: '/visnu.jpeg',
    imagePosition: 'object-center'
  },
  {
    name: 'Rahul Joshi',
    title: 'Powerlifter & National Champion',
    description: 'Rahul Joshi is a National Champion Powerlifter known for his raw strength and exceptional lifting technique. He helps clients master their form, break their limits, and achieve championship-level results.',
    specialties: ['Powerlifting', 'National Champion', 'Strength'],
    instagram: 'https://instagram.com/r.j_rahul_joshi',
    twitter: '#',
    image: '/rahul.jpeg',
    imagePosition: 'object-center'
  },
  {
    name: 'Shivam Rajpurohit',
    title: 'Bodybuilder Champion',
    description: 'Shivam is a Bodybuilder Champion who provides expert training in professional bodybuilding, muscle hypertrophy, and high-intensity cardio. He is dedicated to sculpting champions.',
    specialties: ['Bodybuilding', 'Cardio', 'Champion'],
    instagram: 'https://instagram.com/villan_k23',
    twitter: '#',
    image: '/shivam.jpeg',
    imagePosition: 'object-top'
  }
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-20 relative">
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Meet Our <span className="text-amber-400">Trainers</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-20">
          {trainers.map((trainer, idx) => (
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
                  {/* Base overlay for dark mode */}
                  <div className="absolute inset-0 bg-slate-900/10 dark:bg-slate-900/20 transition-colors duration-500 z-10 pointer-events-none"></div>
                  
                  <img 
                    src={trainer.image} 
                    alt={trainer.name} 
                    className={`w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ${trainer.imagePosition || 'object-center'}`}
                  />
                </div>
                </Tilt>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <div className="mb-2 text-amber-400 text-sm font-semibold tracking-wider uppercase">
                  {trainer.title}
                </div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  {trainer.name}
                </h3>
                
                <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-white/5 shadow-sm p-6 rounded-xl mb-6 relative z-20">
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {trainer.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mb-8">
                  {trainer.specialties.map((spec, i) => (
                    <span key={i} className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      {spec}
                      {i < trainer.specialties.length - 1 && <span className="mx-2 text-slate-600">/</span>}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a href={trainer.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:shadow-lg hover:shadow-pink-500/30 transition-all shadow-sm">
                    <FaInstagram size={18} /> Instagram
                  </a>
                  <a href={trainer.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white font-medium transition-colors shadow-sm">
                    <FaTwitter size={18} /> Twitter
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
