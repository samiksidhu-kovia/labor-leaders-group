import { motion } from 'framer-motion';
import { ClipboardList, UserCheck, ShieldCheck, Wrench, HardHat } from 'lucide-react';

const steps = [
  {
    num: '01',
    Icon: ClipboardList,
    title: 'Workforce Request',
    desc: 'Tell us the trade, location, headcount, and timeline.',
  },
  {
    num: '02',
    Icon: UserCheck,
    title: 'Trade Screening',
    desc: 'We identify workers with the right experience and certifications.',
  },
  {
    num: '03',
    Icon: ShieldCheck,
    title: 'Safety Checks',
    desc: 'Workers are vetted and cleared before being sent to your site.',
  },
  {
    num: '04',
    Icon: Wrench,
    title: 'Jobsite Coordination',
    desc: 'We handle onboarding, documentation, and start-date logistics.',
  },
  {
    num: '05',
    Icon: HardHat,
    title: 'Crew Deployment',
    desc: 'Qualified workers arrive on-site — project, shutdown, or urgent response.',
  },
];

export default function HiringPipeline() {
  return (
    <section className="py-24 bg-[#0A0F1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">The Process</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
            From Request<br />To Jobsite
          </h2>
        </motion.div>
      </div>

      <div className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px relative">
          <div className="hidden lg:block absolute top-[52px] left-[52px] h-px bg-gradient-to-r from-[#FF6B00]/50 via-[#FF6B00]/20 to-transparent pointer-events-none"
            style={{ width: `calc(100% - 100px)` }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative p-8 bg-[#161E2D] border border-[#FF6B00]/10 hover:border-[#FF6B00]/35 transition-all duration-400 cursor-default overflow-hidden"
            >
              <span className="absolute top-4 right-5 text-3xl md:text-5xl font-black text-[#0A0F1A] group-hover:text-[#FF6B00]/8 transition-colors leading-none select-none">
                {step.num}
              </span>

              <div className="w-12 h-12 bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mb-7 group-hover:bg-[#FF6B00]/20 transition-all">
                <step.Icon size={19} className="text-[#FF6B00]" />
              </div>

              <h3 className="text-xs md:text-base font-black uppercase tracking-wider text-white mb-3">{step.title}</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{step.desc}</p>

              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#FF6B00] to-[#FFB347] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}