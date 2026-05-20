import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Users, HardHat, MapPin, AlertTriangle, CloudLightning, Briefcase } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const services = [
  {
    Icon: Briefcase,
    title: 'Executive & Leadership Recruiting',
    description: 'For project managers, superintendents, safety managers, estimators, operations directors, construction managers, QA/QC managers, and interim project leadership.',
    benefits: ['Direct hire and interim leadership support', 'Construction-specific candidate screening', 'Nationwide search', 'Project and operations experience prioritized'],
    process: 'We identify leadership candidates with construction experience, screen for project fit, and help match them to direct hire or interim management needs.',
    accent: '#FF6B00',
  },
  {
    Icon: HardHat,
    title: 'Skilled Trades Placement',
    description: 'For welders, operators, electricians, pipefitters, carpenters, laborers, and field staff.',
    benefits: ['Vetted trade workers', 'Project-based staffing', 'Local and traveling workforce options', 'Built for fast-moving construction needs'],
    process: 'We review your trade requirements, location, timeline, certifications, and headcount, then source qualified workers for the project.',
    accent: '#FF8533',
  },
  {
    Icon: MapPin,
    title: 'On-Site Recruiting',
    description: 'When hiring cannot be managed from behind a desk, we bring recruiting directly to the jobsite.',
    benefits: ['Jobsite candidate intake', 'Sourcing and screening', 'Drug screen coordination', 'Onboarding support', 'Hiring process management'],
    process: 'A recruiter can support the hiring process directly around the jobsite needs, helping manage sourcing, screening, coordination, and worker onboarding from start to finish.',
    accent: '#FF6B00',
  },
  {
    Icon: AlertTriangle,
    title: 'Shutdown & Outage Crew Staffing',
    description: 'Rapid staffing support for planned or emergency shutdowns where every hour matters.',
    benefits: ['Rapid workforce mobilization', 'Skilled trades and field crews', 'Short-term project support', 'Emergency staffing response'],
    process: 'We help identify available workers and crew support for shutdowns, outages, maintenance windows, and urgent project demands.',
    accent: '#FF8533',
  },
  {
    Icon: CloudLightning,
    title: 'Storm Response Workforce Support',
    description: 'Emergency workforce support after weather events, damage, repair demand, and sudden labor spikes.',
    benefits: ['Emergency crew support', 'Roofing, repair, utility, and field labor', 'Fast deployment', 'Multi-state support'],
    process: 'We help contractors and response teams connect with available workers for urgent post-storm repair, recovery, and field operations.',
    accent: '#FF6B00',
  },
  {
    Icon: Users,
    title: 'Interim Management Placement',
    description: 'Temporary project leadership for companies that need experienced managers during gaps, transitions, or urgent project demands.',
    benefits: ['Interim project managers', 'Construction managers', 'Operations support', 'Leadership coverage without long-term commitment'],
    process: 'We match companies with experienced construction leaders who can step into active projects and help keep operations moving.',
    accent: '#FF8533',
  },
];

export default function Services() {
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
        <div className="absolute top-1/2 left-1/3 w-[600px] h-[400px] bg-[#FF6B00]/5 blur-[130px] pointer-events-none -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">What We Offer</span>
            <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-6">
              Construction<br />Workforce<br />Services
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              Workforce support for contractors, industrial teams, skilled trades hiring, project leadership, shutdowns, outages, and urgent labor needs nationwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-px">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group grid lg:grid-cols-3 gap-px bg-white/5"
            >
              <div className="p-10 bg-[#161E2D] group-hover:bg-[#1A2438] transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[2px] h-0 group-hover:h-full transition-all duration-500" style={{ background: svc.accent }} />
                <div className="w-12 h-12 flex items-center justify-center mb-6 border transition-all duration-300"
                  style={{ background: `${svc.accent}10`, borderColor: `${svc.accent}25` }}>
                  <svc.Icon size={19} style={{ color: svc.accent }} />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-4">{svc.title}</h2>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{svc.description}</p>
              </div>

              <div className="p-10 bg-[#0A0F1A]">
                <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-6">Key Benefits</h4>
                <ul className="space-y-3">
                  {svc.benefits.map(b => (
                    <li key={b} className="flex items-start gap-3">
                      <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: svc.accent }} />
                      <span className="text-white text-sm">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 bg-[#0A0F1A]">
                <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-6">How It Works</h4>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{svc.process}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A1008 0%, #2D1A08 40%, #1A0E05 100%)' }}>
        {/* Real construction photo background at low opacity */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1600&q=60&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1008]/80 via-transparent to-[#1A1008]/80" />
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4621A]/15 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-6">Request Workers Now</h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">Tell us the trade, location, and headcount. We'll help you find qualified workers for the project.</p>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[#D4621A] hover:bg-[#B8541A] text-white font-bold text-sm transition-all"
            >
              Request Workers <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}