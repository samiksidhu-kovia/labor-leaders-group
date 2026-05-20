import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Factory, Flame, Zap, Sun, AlertTriangle } from 'lucide-react';

const industries = [
  {
    Icon: Building2,
    title: 'Commercial Construction',
    desc: 'Workforce support for active building projects, contractors, subcontractors, and field operations.',
    img: 'https://media.base44.com/images/public/6a08004d735e63057b386473/a09a30305_image.png',
  },
  {
    Icon: Factory,
    title: 'Industrial Construction',
    desc: 'Skilled labor and leadership support for plants, facilities, heavy construction, and industrial project sites.',
    img: 'https://media.base44.com/images/public/6a08004d735e63057b386473/d6248aa87_image.png',
  },
  {
    Icon: Flame,
    title: 'Oil & Gas',
    desc: 'Crews and project support for plants, refineries, pipeline work, maintenance, and field operations.',
    img: 'https://media.base44.com/images/public/6a08004d735e63057b386473/e714ddcd9_image.png',
  },
  {
    Icon: Zap,
    title: 'Utilities & Infrastructure',
    desc: 'Workers for infrastructure, utility, public works, transmission, and field service projects.',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=75&fit=crop',
  },
  {
    Icon: Sun,
    title: 'Renewable Energy & Solar',
    desc: 'Skilled trades and field crews for solar, renewable energy, and power-related construction projects.',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=75&fit=crop',
  },
  {
    Icon: AlertTriangle,
    title: 'Shutdowns & Outages',
    desc: 'Rapid crew staffing for planned or emergency shutdowns where every hour of downtime is expensive.',
    img: 'https://media.base44.com/images/public/6a08004d735e63057b386473/e349cbee7_image.png',
  },
];

export default function Industries() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section className="py-24 bg-[#161E2D]/25 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#D4621A] text-xs font-bold mb-4 block">Sectors We Serve</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
            Industries
          </h2>

        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#FF6B00]/5">
          {industries.map(({ Icon, title, desc, img }, i) => {
            const isActive = hoveredIndex === i;
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative overflow-hidden cursor-default group"
              >
                {/* Photo background */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={img}
                    alt={title}
                    className={`w-full h-full object-cover transition-all duration-700 ${isActive ? 'scale-110' : 'scale-100'}`}
                  />
                  <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'bg-[#0A0F1A]/55' : 'bg-[#0A0F1A]/70'}`} />
                  {/* Orange tint on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-[#FF6B00]/20 to-transparent transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  {/* Icon over photo */}
                  <div className="absolute bottom-3 left-4">
                    <div className={`w-9 h-9 border flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-[#D4621A] border-[#D4621A]' : 'bg-[#0A0F1A]/70 border-white/20 backdrop-blur-sm'}`}>
                      <Icon size={16} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Text area */}
                <div className={`relative p-6 transition-all duration-500 ${isActive ? 'bg-[#161E2D]' : 'bg-[#0A0F1A]'}`}>
                  <div className={`absolute left-0 top-0 w-[2px] bg-[#D4621A] transition-all duration-500 ${isActive ? 'h-full' : 'h-0'}`} />
                  <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                  <p className={`text-[#94A3B8] text-sm leading-relaxed overflow-hidden transition-all duration-500 ${isActive ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                    {desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}