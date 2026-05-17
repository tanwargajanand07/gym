import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { FaDumbbell, FaHeartbeat, FaFire, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-scroll';
import MagneticButton from './MagneticButton';
import TechMarquee from './TechMarquee';

export default function Hero() {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const fullText = "Transform Your Body, Elevate Your Life";
  
  useEffect(() => {
    let i = 0;
    let timer;
    if (isTyping) {
      timer = setInterval(() => {
        setText(fullText.substring(0, i + 1));
        i++;
        if (i === fullText.length) {
          setIsTyping(false);
          clearInterval(timer);
        }
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isTyping]);

  return (
    <section id="home" className="relative flex flex-col overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-700/20 rounded-full blur-[120px]" />
      </div>

      <div className="w-full pt-28 pb-16">
        <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 rounded-full glass border-amber-500/30 text-amber-400 text-sm font-medium mb-6">
              Welcome to Muscle Craft Gym
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
              Unleash Your <br />
              <span className="text-gradient">Inner Strength</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-slate-700 dark:text-slate-300 font-medium mb-6 h-10">
              {text}
              <span className="animate-pulse text-amber-400">|</span>
            </h2>
            
            <p className="text-slate-600 dark:text-slate-400 text-lg max-w-lg mb-8 leading-relaxed">
              Join the ultimate fitness destination. We provide top-tier equipment, expert trainers, and a motivating environment to help you achieve your physical and mental goals.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="programs" smooth={true} duration={500} offset={-70}>
                <MagneticButton className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-medium flex items-center gap-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                  Our Programs <ArrowRight size={18} />
                </MagneticButton>
              </Link>
              
              <Link to="contact" smooth={true} duration={500} offset={-70}>
                <MagneticButton className="px-6 py-3 rounded-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 text-slate-700 dark:text-white font-medium hover:bg-slate-50 dark:hover:bg-white/10 transition-all flex items-center gap-2 shadow-sm">
                  Join Now
                </MagneticButton>
              </Link>
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-5 mt-10">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Follow Us:</p>
              <a href="#" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors">
                <FaFacebook size={22} />
              </a>
              <a href="#" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors">
                <FaTwitter size={22} />
              </a>
              <a href="#" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors">
                <FaInstagram size={22} />
              </a>
              <a href="mailto:gajanandsain61@gmail.com" className="text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors">
                <Mail size={22} />
              </a>
            </div>
          </motion.div>
          
          {/* Visual Content / Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center relative order-first md:order-none mb-10 md:mb-0 mt-4 md:mt-0"
          >
            <div className="w-80 h-80 relative">
              {/* Outer rotating ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-amber-500/30 rounded-full"
              />
              
              {/* Inner container with Image */}
              <div className="absolute inset-4 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-800 shadow-xl z-10">
                <img 
                  src="/mucl.jpeg" 
                  alt="Muscle Craft Gym" 
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).onerror = null;
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop";
                  }}
                />
              </div>
              
              {/* Floating tech badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 -left-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl p-3.5 rounded-full text-[#61DAFB] flex items-center justify-center z-20"
              >
                <FaDumbbell size={32} />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 -left-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl p-3.5 rounded-full text-[#E11D48] flex items-center justify-center z-20"
              >
                <FaHeartbeat size={32} />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-20 -right-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl p-3.5 rounded-full text-[#F97316] flex items-center justify-center z-20"
              >
                <FaFire size={32} />
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
      </div>
      
      {/* Infinite Tech Marquee at the bottom of Hero */}
      <div className="w-full relative z-20">
        <TechMarquee />
      </div>
    </section>
  );
}
