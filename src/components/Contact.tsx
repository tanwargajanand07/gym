import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      e.target.reset();
      
      // Trigger Confetti
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#3b82f6', '#a855f7']
      });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Get In <span className="text-amber-400">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            Ready to start your fitness journey? Drop us a message or visit us in person. Let's make your goals a reality.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-lg border border-slate-200 dark:border-slate-700/50 shadow-md p-8 flex items-start gap-6 hover:border-amber-400 dark:hover:border-amber-500/30 transition-colors rounded-2xl">
              <div className="p-4 bg-amber-100 dark:bg-amber-500/10 rounded-2xl text-amber-600 dark:text-amber-400">
                <Mail size={28} />
              </div>
              <div>
                <h4 className="text-xl font-medium text-slate-900 dark:text-white mb-1">Email Us</h4>
                <a href="mailto:hello@musclecraftgym.com" className="text-slate-600 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors">hello@musclecraftgym.com</a>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-lg border border-slate-200 dark:border-slate-700/50 shadow-md p-8 flex items-start gap-6 hover:border-yellow-500 dark:hover:border-yellow-600/30 transition-colors rounded-2xl">
              <div className="p-4 bg-yellow-100 dark:bg-yellow-600/10 rounded-2xl text-yellow-700 dark:text-yellow-500">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="text-xl font-medium text-slate-900 dark:text-white mb-1">Call Us</h4>
                <a href="tel:9549848577" className="text-slate-600 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors">+91 95498 48577</a>
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/place/Muscle+craft/@27.9869241,73.229739,13z/data=!4m10!1m2!2m1!1smuscle+craft!3m6!1s0x393fe7615fbc81df:0x92e052db2f994eb5!8m2!3d27.9869241!4d73.3018368!15sCgxtdXNjbGUgY3JhZnSSAQNneW3gAQA!16s%2Fg%2F11xp1w4ydk?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noreferrer"
              className="block"
            >
              <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-lg border border-slate-200 dark:border-slate-700/50 shadow-md p-8 flex items-start gap-6 hover:border-purple-400 dark:hover:border-purple-500/30 transition-colors rounded-2xl cursor-pointer hover:shadow-lg">
                <div className="p-4 bg-purple-100 dark:bg-purple-500/10 rounded-2xl text-purple-600 dark:text-purple-400">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-slate-900 dark:text-white mb-1">Location</h4>
                  <p className="text-slate-600 dark:text-slate-400">Muscle Craft Gym, Gopeshwar Basti, Bikaner</p>
                  <p className="text-purple-500 dark:text-purple-400 text-sm mt-1 font-medium">📍 Click to open in Google Maps</p>
                </div>
              </div>
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-lg border border-slate-200 dark:border-slate-700/50 shadow-xl rounded-2xl p-8 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  required
                  className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  placeholder="How can I help you?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  required
                  className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting || isSuccess}
                className={`w-full font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-90 disabled:cursor-not-allowed ${
                  isSuccess 
                    ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                    : 'bg-gradient-to-r from-amber-500 to-yellow-700 text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                }`}
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Sending...</span>
                ) : isSuccess ? (
                  <>Message Sent! <CheckCircle2 size={18} /></>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
