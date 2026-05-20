import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Truck, Zap, Wrench, HardHat, Users } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import JobListingsBoard from '../components/sections/JobListingsBoard';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

// Six core trades shown as cards; leadership/specialty roles listed in copy below
const roles = [
  {
    Icon: Flame, title: 'Welders', accent: '#FF6B00',
    desc: 'Structural, pipe, industrial, shutdown, and field welding professionals.',
    skills: ['Structural', 'Pipe', 'Industrial', 'Shutdown'],
    img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=500&q=75&fit=crop',
  },
  {
    Icon: Zap, title: 'Electricians', accent: '#FF8533',
    desc: 'Commercial, industrial, utility, and project-based electrical professionals.',
    skills: ['Commercial', 'Industrial', 'Utility', 'Power'],
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=75&fit=crop',
  },
  {
    Icon: Wrench, title: 'Pipefitters', accent: '#FF6B00',
    desc: 'Experienced pipefitters for industrial projects, plants, and shutdowns.',
    skills: ['Industrial', 'Plant Work', 'Shutdown', 'Field'],
    img: 'https://media.base44.com/images/public/6a08004d735e63057b386473/c34b76dd4_image.png',
  },
  {
    Icon: Truck, title: 'Operators', accent: '#FF8533',
    desc: 'Equipment operators for construction, infrastructure, and industrial projects.',
    skills: ['Heavy Equipment', 'Civil', 'Sitework', 'Infrastructure'],
    img: 'https://media.base44.com/images/public/6a08004d735e63057b386473/274813cc6_image.png',
  },
  {
    Icon: HardHat, title: 'Laborers', accent: '#FF6B00',
    desc: 'General and skilled laborers for construction, industrial, and infrastructure projects.',
    skills: ['General Labor', 'Demo', 'Site Work', 'Infrastructure'],
    img: 'https://media.base44.com/images/public/6a08004d735e63057b386473/1422f9530_image.png',
  },
  {
    Icon: Users, title: 'Project Managers', accent: '#FF8533',
    desc: 'Construction project leaders managing schedules, crews, budgets, and jobsite execution.',
    skills: ['Commercial', 'Industrial', 'Field Leadership', 'Operations'],
    img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=75&fit=crop',
  },
];

const workerBenefits = [
  { title: 'Project-Based Opportunities', desc: 'Short-term, long-term, and multi-state project placements.' },
  { title: 'Travel Work Available', desc: 'Shutdown, outage, storm response, and travel project opportunities.' },
  { title: 'Skilled Trades Support', desc: 'We help you find the right project work for your trade and experience.' },
  { title: 'Multiple Industries', desc: 'Commercial, industrial, oil & gas, utilities, renewable energy, and more.' },
];

export default function Workers() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)`, backgroundSize: '64px 64px' }}
        />
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[400px] bg-[#FF6B00]/5 blur-[130px] pointer-events-none -translate-y-1/2" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Construction Workforce</span>
            <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-6">
              Find Skilled Trades<br />&amp; Construction<br />Work
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl mb-8">
              Browse current openings or submit your worker profile so Labor Leaders Group can match you with project-based construction opportunities across the country.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => {
                  const boardElement = document.querySelector('section:has([class*="JobListingsBoard"])');
                  if (boardElement) boardElement.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#FF6B00] hover:bg-[#FF8533] text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
              >
                View Current Openings <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => navigate(createPageUrl('Contact'))}
                className="group inline-flex items-center gap-3 px-8 py-4 border border-[#FF6B00] hover:bg-[#FF6B00]/10 text-[#FF6B00] font-black uppercase tracking-[0.2em] text-xs transition-all"
              >
                Submit Worker Profile <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Job Listings Board */}
      <JobListingsBoard />

      {/* Worker / Job Seeker Section */}
      <section className="py-24 px-6 bg-[#161E2D]/35">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 max-w-2xl">
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">For Job Seekers</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
              Looking for<br />Construction Work?
            </h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed mt-6">
              Submit your trade, experience, location, travel availability, and certifications so we can match you with project opportunities across the country.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#FF6B00]/5 mb-12">
            {workerBenefits.map(({ title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500"
              >
                <h3 className="text-sm font-black uppercase tracking-wider text-[#FF6B00] mb-3">{title}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={() => navigate(createPageUrl('Contact'))}
            className="group inline-flex items-center gap-3 px-10 py-5 bg-[#FF6B00] hover:bg-[#FF8533] text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
          >
            Submit Worker Profile <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </section>

      {/* Role Grid — 6 core trades */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Opportunities</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">
              Trades &amp; Roles<br />We Support
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 mb-8">
            {roles.map(({ Icon, title, desc, skills, accent, img }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group relative bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500 overflow-hidden"
              >
                <div className="relative h-36 overflow-hidden">
                  <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0F1A]" />
                  <div className="absolute inset-0" style={{ background: `${accent}18` }} />
                  <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center" style={{ background: accent, opacity: 0.9 }}>
                    <Icon size={14} className="text-white" />
                  </div>
                </div>
                <div className="p-6 relative">
                  <div className="absolute top-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500"
                    style={{ background: `linear-gradient(to right, ${accent}, #FFB347)` }}
                  />
                  <h4 className="text-lg font-black text-white mb-2 uppercase tracking-tight">{title}</h4>
                  <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {skills.map(s => (
                      <span key={s} className="px-2 py-0.5 bg-white/5 border border-white/8 text-[#94A3B8] text-[10px] font-mono">{s}</span>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={() => navigate(createPageUrl('Contact'))}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider group-hover:gap-3 transition-all"
                    style={{ color: accent }}
                  >
                    View {title} Opportunities <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional roles note */}
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center text-[#94A3B8] text-sm mt-6">
            Additional roles include carpenters, safety managers, estimators, superintendents, QA/QC managers, and construction managers.
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}