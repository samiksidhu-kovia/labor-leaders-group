import { motion } from 'framer-motion';
import { ArrowRight, Flame, Truck, Zap, Wrench, HardHat, Users, Package, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const roles = [
  { Icon: Flame,   title: 'Welders',           desc: 'Structural, pipe, and industrial welding professionals for project and shutdown work.', skills: 'Structural · Pipe · Industrial · Shutdown' },
  { Icon: Zap,     title: 'Electricians',       desc: 'Commercial, industrial, and utility electrical professionals.', skills: 'Commercial · Industrial · Utility · Power' },
  { Icon: Wrench,  title: 'Pipefitters',        desc: 'Experienced pipefitters for plants, shutdowns, and field operations.', skills: 'Industrial · Plant Work · Shutdown · Field' },
  { Icon: Truck,   title: 'Operators',          desc: 'Equipment operators for construction, infrastructure, and industrial projects.', skills: 'Heavy Equipment · Civil · Sitework' },
  { Icon: Package, title: 'Laborers',           desc: 'Skilled general laborers for active construction sites and field support roles.', skills: 'General Labor · Site Work · Demo · Field' },
  { Icon: HardHat, title: 'Superintendents',    desc: 'On-site construction leadership managing crews, schedules, and coordination.', skills: 'Site Leadership · Scheduling · Safety' },
  { Icon: Users,   title: 'Project Managers',   desc: 'Construction project leaders managing schedules, crews, and jobsite execution.', skills: 'Commercial · Industrial · Field Leadership' },
  { Icon: Shield,  title: 'Safety Managers',    desc: 'Dedicated safety professionals ensuring compliance and site safety standards.', skills: 'OSHA · Site Safety · Compliance · Training' },
];

export default function TalentMarketplace() {
  const navigate = useNavigate();
  return (
    <section className="py-24 bg-[#0A0F1A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="text-[#D4621A] text-xs font-bold mb-4 block">Skilled Trades We Place</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
              Trades We<br />Place
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(createPageUrl('Workers'))}
            className="group flex items-center gap-3 px-8 py-4 bg-[#D4621A] hover:bg-[#B8541A] text-white font-bold text-sm transition-all self-start md:self-auto"
          >
            View All Roles
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {roles.map(({ Icon, title, desc, skills }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group relative p-8 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500 cursor-default overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#D4621A] group-hover:w-full transition-all duration-500" />

              <div className="w-10 h-10 bg-[#D4621A]/10 border border-[#D4621A]/20 flex items-center justify-center group-hover:bg-[#D4621A]/20 transition-all mb-5">
                <Icon size={17} className="text-[#D4621A]" />
              </div>

              <h4 className="text-sm font-bold text-white mb-2">{title}</h4>
              <p className="text-[#94A3B8] text-xs leading-relaxed mb-3">{desc}</p>
              <p className="text-[#94A3B8]/50 text-[10px] tracking-wide">{skills}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}