import { motion } from 'framer-motion';
import { HardHat, Shield, Zap, Globe } from 'lucide-react';

const advantages = [
  { Icon: HardHat, title: 'Built for Construction Hiring', desc: 'We understand trades, jobsite urgency, project timelines, safety requirements, and the cost of labor delays.' },
  { Icon: Shield, title: 'Safety-First Screening', desc: 'Workers are screened, vetted, and checked before being presented for placement.' },
  { Icon: Zap, title: 'Rapid Response for Urgent Needs', desc: 'Whether it is a planned project, outage, or emergency response, we move quickly when the timeline is tight.' },
  { Icon: Globe, title: 'Nationwide Workforce Reach', desc: 'We support projects across all 50 states without limiting your hiring pool to one local market.' },
];

export default function CompanyValue() {
  return (
    <section className="py-24 bg-[#161E2D]/25">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden"
          >
            <div className="relative h-[420px] overflow-hidden">
              <img
                src="https://media.base44.com/images/public/6a08004d735e63057b386473/8b5cf53cf_image.png"
                alt="Construction workers on active jobsite"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#161E2D]/60 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161E2D]/50 to-transparent" />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6">
                <div className="px-4 py-2 bg-[#D4621A] text-white text-xs font-bold">
                  Field-Tested. Safety-First.
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#D4621A] text-xs font-bold mb-4 block">Why Us</span>
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-[0.95] mb-12">
              Why Contractors Work With Us
            </h2>

            <div className="space-y-6">
              {advantages.map(({ Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-start group"
                >
                  <div className="w-10 h-10 bg-[#D4621A]/10 border border-[#D4621A]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4621A]/20 transition-all mt-0.5">
                    <Icon size={15} className="text-[#D4621A]" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1.5">{title}</h4>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}