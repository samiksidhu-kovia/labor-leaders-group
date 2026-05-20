import { motion } from 'framer-motion';
import { MapPin, Briefcase, HardHat, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const benefits = [
  {
    Icon: Briefcase,
    title: 'Project-Based Opportunities',
    desc: 'Short-term, long-term, and travel project placements across construction, industrial, and skilled trades sectors nationwide.',
  },
  {
    Icon: MapPin,
    title: 'Travel Work Available',
    desc: 'If you can travel, we can match you with out-of-state projects, shutdowns, outages, and response work across all 50 states.',
  },
  {
    Icon: HardHat,
    title: 'Skilled Trades Career Support',
    desc: 'We help tradespeople find real project work, communicate clearly, and build a pipeline of opportunities that match your skills.',
  },
];

export default function CandidateExperience() {
  const navigate = useNavigate();
  return (
    <section className="py-24 bg-[#0A0F1A] relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#FF6B00]/4 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">For Workers</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-[0.9] mb-6">
            Looking for<br />Construction Work?
          </h2>
          <p className="text-[#94A3B8] text-lg leading-relaxed">
            Submit your trade, experience, location, travel availability, and certifications so we can match you with project opportunities across the country.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#FF6B00]/5 mb-12">
          {benefits.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.13 }}
              className="group p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500"
            >
              <div className="w-12 h-12 bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mb-6 group-hover:bg-[#FF6B00]/20 transition-all">
                <Icon size={19} className="text-[#FF6B00]" />
              </div>
              <h3 className="text-base font-black uppercase tracking-wider text-white mb-3">{title}</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate(createPageUrl('Contact'))}
          className="group flex items-center gap-3 px-8 py-4 border border-[#FF6B00]/35 hover:border-[#FF6B00] text-[#FF6B00] font-black uppercase tracking-[0.2em] text-xs transition-all"
        >
          Submit Worker Profile
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </section>
  );
}