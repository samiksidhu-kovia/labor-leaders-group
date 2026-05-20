import { motion } from 'framer-motion';
import { Globe, HardHat, Shield, Zap } from 'lucide-react';

const stats = [
  { icon: Globe, value: 'Nationwide', label: 'Coverage — All 50 States' },
  { icon: HardHat, value: 'Skilled Trades', label: 'Construction Focus' },
  { icon: Shield, value: 'Safety-First', label: 'Screening Process' },
  { icon: Zap, value: 'Rapid Response', label: 'For Urgent Needs' },
];

export default function CredibilityStrip() {
  return (
    <div className="border-y border-white/5 bg-[#161E2D]/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-[#D4621A]/10 border border-[#D4621A]/25 flex items-center justify-center flex-shrink-0">
                <Icon size={17} className="text-[#D4621A]" />
              </div>
              <div>
                <div className="text-white font-bold text-sm leading-tight">{value}</div>
                <div className="text-[#94A3B8] text-xs mt-0.5">{label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}