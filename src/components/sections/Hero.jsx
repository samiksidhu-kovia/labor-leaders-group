import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

// Cinematic construction site hero image
const HERO_IMG = 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1600&q=85&fit=crop';

const WorkforceRequestCard = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="w-full max-w-lg bg-[#161E2D] border border-[#D4621A]/30 overflow-hidden"
    >
      {/* Card header */}
      <div className="bg-gradient-to-r from-[#D4621A]/15 to-transparent px-6 py-5 border-b border-[#D4621A]/20">
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-[#D4621A] animate-pulse" />
          <span className="text-[#D4621A] text-[10px] font-black uppercase tracking-[0.3em]">Active Request</span>
        </div>
        <h3 className="text-white font-black text-base tracking-tight">Industrial Shutdown Crew</h3>
      </div>

      {/* Card body */}
      <div className="px-6 py-5 space-y-4">
        {/* Location */}
        <div className="pb-4 border-b border-[#D4621A]/15">
          <p className="text-[#94A3B8] text-xs font-black uppercase tracking-[0.2em] mb-1.5">Location</p>
          <p className="text-white text-sm font-semibold">Houston, TX</p>
        </div>

        {/* Roles Needed */}
        <div className="pb-4 border-b border-[#D4621A]/15">
          <p className="text-[#94A3B8] text-xs font-black uppercase tracking-[0.2em] mb-2.5">Roles Needed</p>
          <div className="space-y-1.5">
            <div className="text-white text-sm">Welders — <span className="text-[#D4621A] font-bold">4</span></div>
            <div className="text-white text-sm">Pipefitters — <span className="text-[#D4621A] font-bold">2</span></div>
            <div className="text-white text-sm">Safety Manager — <span className="text-[#D4621A] font-bold">1</span></div>
          </div>
        </div>

        {/* Timeline & Travel */}
        <div className="pb-4 border-b border-[#D4621A]/15 grid grid-cols-2 gap-6">
          <div>
            <p className="text-[#94A3B8] text-xs font-black uppercase tracking-[0.2em] mb-1.5">Start Timeline</p>
            <p className="text-white text-sm font-semibold">ASAP</p>
          </div>
          <div>
            <p className="text-[#94A3B8] text-xs font-black uppercase tracking-[0.2em] mb-1.5">Travel Crews</p>
            <p className="text-white text-sm font-semibold">Available</p>
          </div>
        </div>

        {/* Screening Status */}
        <div className="pb-4 border-b border-[#D4621A]/15">
          <p className="text-[#94A3B8] text-xs font-black uppercase tracking-[0.2em] mb-2">Screening Status</p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D4621A] animate-pulse" />
            <span className="text-white text-sm font-semibold">Reviewing qualified workers</span>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-[#94A3B8]/50 text-xs uppercase tracking-[0.15em] pt-1">Nationwide skilled trades support</p>

        {/* CTA button */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate(createPageUrl('Contact'))}
          className="group w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#D4621A]/90 hover:bg-[#D4621A] text-white font-bold text-sm transition-all mt-2"
        >
          Start a Workforce Request
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1A] pt-20">

      {/* Full-bleed cinematic construction photo */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={HERO_IMG}
          alt="Active construction site with crane and steel structure"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-layer dark gradient — heavy on the left for text legibility, lighter right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1A] via-[#0A0F1A]/88 to-[#0A0F1A]/55" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A] via-transparent to-[#0A0F1A]/60" />
        {/* Subtle orange tint on the right edge */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#FF6B00]/10 via-transparent to-transparent" />
      </div>

      {/* Subtle blueprint grid on top of photo — very faint */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)`,
        backgroundSize: '64px 64px', opacity: 0.012,
      }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center py-20 relative">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FF6B00]/10 border border-[#FF6B00]/25 mb-8 backdrop-blur-sm"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-[#D4621A] text-xs font-bold">Labor Leaders Group — Building Stronger Futures</span>
          </motion.div>

          <h1 className="text-5xl lg:text-6xl xl:text-[5rem] font-black tracking-tight text-white leading-[0.92] mb-8 uppercase">
            Get Vetted<br />
            <span className="text-[#D4621A]">SKILLED TRADES</span><br />
            Crews When<br />
            The Project<br />
            can't wait.
          </h1>

          <p className="text-[#CBD5E1] text-lg leading-relaxed max-w-lg mb-10">
            We help contractors, construction companies, and industrial teams find screened skilled tradespeople, field crews, and project leadership for active projects, shutdowns, outages, storm response, and urgent staffing needs across the United States.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-[#D4621A] hover:bg-[#B8541A] text-white font-bold text-sm transition-all"
            >
              Request Workers
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="flex items-center justify-center gap-3 px-8 py-4 border border-white/30 hover:border-white/60 text-white font-bold text-sm transition-all backdrop-blur-sm"
            >
              Find Work
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="hidden lg:flex items-center justify-end"
        >
          <WorkforceRequestCard />
        </motion.div>
      </div>
    </section>
  );
}