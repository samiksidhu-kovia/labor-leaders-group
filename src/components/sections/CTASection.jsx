import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function CTASection() {
  const navigate = useNavigate();
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A1008 0%, #2D1A08 40%, #1A0E05 100%)' }}>
      {/* Real construction photo background at low opacity */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1600&q=60&fit=crop"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1008]/80 via-transparent to-[#1A1008]/80" />
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4621A]/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tight text-white mb-6 leading-[0.92]">
            Need Workers for an Active Project?
          </h2>
          <p className="text-white/70 text-lg mb-14 leading-relaxed max-w-xl mx-auto">
            Tell us the trade, location, headcount, and timeline. We'll help you identify qualified workers and crew support for your project.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group flex items-center justify-center gap-3 px-10 py-5 bg-[#D4621A] hover:bg-[#B8541A] text-white font-bold text-sm transition-all"
            >
              Request Workers
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group flex items-center justify-center gap-3 px-10 py-5 border border-white/40 hover:border-white/70 text-white font-bold text-sm transition-all"
            >
              Find Work
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}