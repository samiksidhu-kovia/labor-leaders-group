import { motion } from 'framer-motion';
import { AlertTriangle, Clock, Users, MapPin, HardHat, Globe } from 'lucide-react';

const painPoints = [
  { Icon: Users, text: 'Projects delayed because crews are short' },
  { Icon: Clock, text: 'Too much time wasted screening unqualified applicants' },
  { Icon: AlertTriangle, text: 'Emergency jobs needing workers fast' },
  { Icon: HardHat, text: 'Leadership gaps on active projects' },
  { Icon: Clock, text: 'Shutdowns and outages where every hour matters' },
  { Icon: Globe, text: 'Contractors needing workers across multiple states' },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#161E2D]/35">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Real Problems</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
            Built for the Real<br />Problems Contractors Face
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#FF6B00]/5">
          {painPoints.map(({ Icon, text }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#FF6B00] to-[#FFB347] group-hover:w-full transition-all duration-500" />
              <div className="w-10 h-10 bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mb-6 group-hover:bg-[#FF6B00]/20 transition-all">
                <Icon size={17} className="text-[#FF6B00]" />
              </div>
              <p className="text-white font-bold text-base leading-snug">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}