import { motion } from 'framer-motion';

const COVERAGE_PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&q=75&fit=crop', city: 'Houston, TX' },
  { src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=75&fit=crop', city: 'Chicago, IL' },
  { src: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=500&q=75&fit=crop', city: 'Dallas, TX' },
  { src: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=500&q=75&fit=crop', city: 'New York, NY' },
  { src: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=500&q=75&fit=crop', city: 'Los Angeles, CA' },
  { src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=75&fit=crop', city: 'Atlanta, GA' },
];

export default function NationwideCoverage() {
  return (
    <section className="py-24 bg-[#0A0F1A] relative overflow-hidden">
      {/* Very subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(#4A5568 1px, transparent 1px), linear-gradient(90deg, #4A5568 1px, transparent 1px)`,
        backgroundSize: '32px 32px', opacity: 0.03,
      }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: heading + stats */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-[#D4621A] text-xs font-bold mb-4 block">Service Area</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none mb-6">
              All 50<br />States.
            </h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-10 max-w-md">
              We staff construction and skilled trade projects across the entire country. No geographic limit. Whether it's a single city job or a multi-state shutdown, we can help find the workers.
            </p>

            <div className="grid grid-cols-2 gap-px bg-white/5">
              {[
                { v: '50', l: 'States Covered' },
                { v: 'National', l: 'Skilled Trade Network' },
                { v: 'Travel', l: 'Crews Available' },
                { v: 'Multi-State', l: 'Project Support' },
              ].map(({ v, l }) => (
                <div key={l} className="p-6 bg-[#161E2D]">
                  <div className="text-xl font-black text-[#D4621A] mb-0.5">{v}</div>
                  <div className="text-[#94A3B8] text-xs">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: photo grid of active jobsites nationwide */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="text-[9px] font-black uppercase tracking-[0.3em] text-[#FF6B00]/70 mb-3">Active Jobsites — Nationwide</div>

            <div className="grid grid-cols-3 gap-px bg-[#FF6B00]/10">
              {COVERAGE_PHOTOS.map(({ src, city }, i) => (
                <motion.div
                  key={city}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="relative overflow-hidden group"
                  style={{ aspectRatio: '4/3' }}
                >
                  <img
                    src={src}
                    alt={`Construction site — ${city}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#0A0F1A]/55 group-hover:bg-[#0A0F1A]/30 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/80 to-transparent" />
                  {/* City label */}
                  <div className="absolute bottom-2 left-2 right-2">
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/80">{city}</span>
                  </div>
                  {/* Orange dot */}
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#D4621A]" />
                </motion.div>
              ))}
            </div>

            {/* Footer label */}
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4621A]" />
                <span className="text-xs font-medium text-[#94A3B8]/70">Active Market</span>
              </div>
              <div className="text-[9px] text-[#94A3B8]/40 font-mono">·</div>
              <span className="text-xs text-[#94A3B8]/50 font-medium">Crews Deploy Nationwide</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}