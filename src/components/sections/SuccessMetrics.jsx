import { motion } from 'framer-motion';
import { Globe, HardHat, Shield, Smartphone } from 'lucide-react';

const blocks = [
  { Icon: Globe, value: '50 States', label: 'Nationwide Project Coverage', color: '#D4621A' },
  { Icon: HardHat, value: 'Construction', label: 'Skilled Trades Focused', color: '#D4621A' },
  { Icon: Shield, value: 'Safety-First', label: 'Pre-Screened Workers', color: '#D4621A' },
  { Icon: Smartphone, value: 'App Coming', label: 'Future On-Demand Platform', color: '#D4621A' },
];

export default function SuccessMetrics() {
  return (
    <section className="py-24 bg-[#0A0F1A] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#D4621A] text-xs font-bold mb-4 block">Built for This Work</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
            What We<br />Bring to the Site
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {blocks.map(({ Icon, value, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-10 bg-[#161E2D] border border-white/5 overflow-hidden group hover:border-[#FF6B00]/20 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `${color}08` }}
              />
              <Icon size={22} className="mb-6 opacity-50" style={{ color }} />
              <div className="text-3xl font-black text-white tracking-tighter mb-2 leading-none" style={{ color }}>
                {value}
              </div>
              <div className="text-[#94A3B8] text-xs mt-2">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}