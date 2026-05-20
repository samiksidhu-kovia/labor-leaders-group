import { motion } from 'framer-motion';
import { ArrowRight, ClipboardList, Users, Wrench, HardHat, MapPin, ShieldCheck, HardDrive } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const EMPLOYER_IMG = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80&fit=crop&crop=top';
const WORKER_IMG   = 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80&fit=crop';

export default function EmployerWorkerSplit() {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-[#0A0F1A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">

          {/* ── For Employers ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden"
          >
            {/* Photo strip at top */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={EMPLOYER_IMG}
                alt="Project manager reviewing plans on construction site"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0F1A]/40 to-[#161E2D]" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/15 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-2.5 py-1 bg-[#D4621A] text-white text-xs font-bold">For Contractors</span>
              </div>
            </div>

            {/* Card content */}
            <div className="relative p-10 bg-[#161E2D] hover:bg-[#1A2438] transition-all duration-500">
              <div className="absolute top-0 left-0 w-[2px] h-0 group-hover:h-full bg-[#FF6B00] transition-all duration-500" />

              <h3 className="text-3xl font-black uppercase tracking-tight text-white mb-4 leading-tight">Need Workers?</h3>
              <p className="text-[#94A3B8] text-base leading-relaxed mb-6">
                Need skilled trades, field crews, or project leadership? Request workers for your next project, outage, shutdown, or urgent staffing need.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  { Icon: ClipboardList, label: 'Project Managers' },
                  { Icon: Users, label: 'Field Crews' },
                  { Icon: ShieldCheck, label: 'Safety Screened' },
                  { Icon: MapPin, label: 'Nationwide' },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5 px-2.5 py-1 bg-[#D4621A]/10 border border-[#D4621A]/20 text-[#D4621A] text-xs font-medium">
                    <Icon size={9} />
                    {label}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(createPageUrl('Contact'))}
                className="group/btn flex items-center gap-3 px-8 py-4 bg-[#D4621A] hover:bg-[#B8541A] text-white font-bold text-sm transition-all"
              >
                Request Workers
                <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>

          {/* ── For Workers ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="group relative overflow-hidden"
          >
            {/* Photo strip at top */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={WORKER_IMG}
                alt="Skilled tradesperson with hardhat on active jobsite"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0F1A]/40 to-[#0A0F1A]" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A0F1A]/30" />
              <div className="absolute top-4 left-4">
                <span className="px-2.5 py-1 bg-white/15 border border-white/20 text-white text-[9px] font-black uppercase tracking-[0.3em] backdrop-blur-sm">For Tradespeople</span>
              </div>
            </div>

            {/* Card content */}
            <div className="relative p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500">
              <div className="absolute top-0 left-0 w-[2px] h-0 group-hover:h-full bg-[#94A3B8] transition-all duration-500" />

              <h3 className="text-3xl font-black uppercase tracking-tight text-white mb-4 leading-tight">Looking for Work?</h3>
              <p className="text-[#94A3B8] text-base leading-relaxed mb-6">
                Submit your trade, experience, certifications, location, and travel availability so we can match you with project opportunities across the country.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  { Icon: Wrench, label: 'Welders' },
                  { Icon: HardDrive, label: 'Operators' },
                  { Icon: HardHat, label: 'Electricians' },
                  { Icon: MapPin, label: 'Travel Work' },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 text-[#94A3B8] text-xs font-medium">
                    <Icon size={9} />
                    {label}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(createPageUrl('Contact'))}
                className="group/btn flex items-center gap-3 px-8 py-4 border border-white/25 hover:border-white/50 text-white font-bold text-sm transition-all"
              >
                Find Work
                <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}