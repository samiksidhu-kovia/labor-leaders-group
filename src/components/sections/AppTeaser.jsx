import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export default function AppTeaser() {
  return (
    <section className="py-20 bg-[#161E2D]/30 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(#D4621A 1px, transparent 1px), linear-gradient(90deg, #D4621A 1px, transparent 1px)`,
        backgroundSize: '64px 64px', opacity: 0.012,
      }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: copy */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[#D4621A]/10 border border-[#D4621A]/25 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D4621A] animate-pulse" />
              <span className="text-[#D4621A] text-xs font-bold">Coming Soon</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-[0.92] mb-6">
              On-Demand Workforce<br />App Coming Soon
            </h2>
            <p className="text-[#94A3B8] text-base leading-relaxed mb-10 max-w-md">
              A future platform built to help contractors request skilled trade labor faster and help workers connect with project opportunities.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button disabled className="flex items-center justify-center gap-2 px-7 py-3.5 bg-[#D4621A]/80 text-white font-bold text-sm opacity-80 cursor-default">
                <Clock size={13} />
                Join Contractor Waitlist
              </button>
              <button disabled className="flex items-center justify-center gap-2 px-7 py-3.5 border border-white/20 text-white font-bold text-sm opacity-80 cursor-default">
                <Clock size={13} />
                Join Worker Waitlist
              </button>
            </div>
          </motion.div>

          {/* Right: jobsite image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative overflow-hidden"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="https://media.base44.com/images/public/6a08004d735e63057b386473/a151cde73_image.png"
                alt="Construction workers on jobsite"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/80 via-[#0A0F1A]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="inline-flex items-center gap-2 px-3 py-2 bg-[#0A0F1A]/90 border border-[#D4621A]/30">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4621A] animate-pulse" />
                  <span className="text-white text-xs font-bold">Platform launching soon — join the waitlist</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}